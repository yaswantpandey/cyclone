import { GoogleGenAI } from "@google/genai";
import type { z } from "zod";
import { DEFAULT_GEMINI_MODEL } from "../config";
import { parseJsonSafe } from "../schemas";
import type { ApiResponseStatus, FallbackReason } from "../../types/api";

export interface GeminiGenerateParams {
  model: string;
  contents: string;
  config?: {
    systemInstruction?: string;
    temperature?: number;
    responseMimeType?: string;
    abortSignal?: AbortSignal;
  };
}

export interface GeminiClientLike {
  models: {
    generateContent: (params: GeminiGenerateParams) => Promise<{ text?: string | null }>;
    generateContentStream?: (
      params: GeminiGenerateParams
    ) => Promise<AsyncIterable<{ text?: string | null }>>;
  };
}

export interface CallGeminiJsonOptions<T> {
  client: GeminiClientLike | null;
  model?: string;
  prompt: string;
  systemInstruction: string;
  temperature?: number;
  schema: z.ZodType<T>;
  fallback: () => T;
  simulated?: () => T;
  timeoutMs?: number;
}

export interface GeminiServiceOutcome<T> {
  status: ApiResponseStatus;
  data: T;
  fallbackReason?: FallbackReason;
}

export interface CallGeminiTextOptions {
  client: GeminiClientLike | null;
  model?: string;
  prompt: string;
  systemInstruction: string;
  temperature?: number;
  fallback: () => string;
  simulated?: () => string;
  timeoutMs?: number;
}

export interface StreamGeminiTextOptions extends CallGeminiTextOptions {
  onChunk: (chunk: string) => void;
}

export function getGeminiClient(
  apiKey: string | undefined = process.env.GEMINI_API_KEY
): GeminiClientLike | null {
  const key = (apiKey ?? "").trim();
  if (!key) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  }) as unknown as GeminiClientLike;
}

function isAbortError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  return error.name === "AbortError" || error.message.toLowerCase().includes("aborted");
}

async function withTimeoutSignal<T>(
  timeoutMs: number | undefined,
  run: (signal?: AbortSignal) => Promise<T>
): Promise<T> {
  if (!timeoutMs || timeoutMs <= 0) {
    return run(undefined);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await Promise.race([
      run(controller.signal),
      new Promise<never>((_resolve, reject) => {
        controller.signal.addEventListener(
          "abort",
          () => {
            const abortErr = new Error("Gemini request timed out");
            abortErr.name = "AbortError";
            reject(abortErr);
          },
          { once: true }
        );
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Unified helper: call Gemini -> parse JSON -> validate with Zod -> fall back cleanly.
 * Never throws; always returns a typed result with status ("success" | "simulated" | "fallback").
 */
export async function callGeminiJsonWithFallback<T>(
  options: CallGeminiJsonOptions<T>
): Promise<GeminiServiceOutcome<T>> {
  const {
    client,
    model = DEFAULT_GEMINI_MODEL,
    prompt,
    systemInstruction,
    temperature = 0.2,
    schema,
    fallback,
    simulated,
    timeoutMs,
  } = options;

  if (!client) {
    return {
      status: "simulated",
      data: simulated ? simulated() : fallback(),
    };
  }

  try {
    const response = await withTimeoutSignal(timeoutMs, (abortSignal) =>
      client.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction,
          temperature,
          responseMimeType: "application/json",
          ...(abortSignal ? { abortSignal } : {}),
        },
      })
    );

    const rawText = response?.text;
    if (!rawText || !rawText.trim()) {
      return { status: "fallback", fallbackReason: "empty_output", data: fallback() };
    }

    const parsed = parseJsonSafe(rawText);
    if (parsed === null) {
      return { status: "fallback", fallbackReason: "invalid_json", data: fallback() };
    }

    const validated = schema.safeParse(parsed);
    if (!validated.success) {
      return { status: "fallback", fallbackReason: "schema_mismatch", data: fallback() };
    }

    return { status: "success", data: validated.data };
  } catch (error) {
    const fallbackReason: FallbackReason = isAbortError(error) ? "timeout" : "gemini_error";
    console.error(
      `[gemini] JSON call failed (${fallbackReason}):`,
      error instanceof Error ? error.message : error
    );
    return { status: "fallback", fallbackReason, data: fallback() };
  }
}

/**
 * Unified helper for plain-text Gemini responses with fallback.
 */
export async function callGeminiTextWithFallback(
  options: CallGeminiTextOptions
): Promise<GeminiServiceOutcome<string>> {
  const {
    client,
    model = DEFAULT_GEMINI_MODEL,
    prompt,
    systemInstruction,
    temperature = 0.3,
    fallback,
    simulated,
    timeoutMs,
  } = options;

  if (!client) {
    return {
      status: "simulated",
      data: simulated ? simulated() : fallback(),
    };
  }

  try {
    const response = await withTimeoutSignal(timeoutMs, (abortSignal) =>
      client.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction,
          temperature,
          ...(abortSignal ? { abortSignal } : {}),
        },
      })
    );

    const trimmed = response?.text?.trim();
    if (!trimmed) {
      return { status: "fallback", fallbackReason: "empty_output", data: fallback() };
    }

    return { status: "success", data: trimmed };
  } catch (error) {
    const fallbackReason: FallbackReason = isAbortError(error) ? "timeout" : "gemini_error";
    console.error(
      `[gemini] Text call failed (${fallbackReason}):`,
      error instanceof Error ? error.message : error
    );
    return { status: "fallback", fallbackReason, data: fallback() };
  }
}

/**
 * Streams Gemini text tokens incrementally via callback, with clean fallback chunking
 * when Gemini is unconfigured, doesn't expose streaming, or errors.
 */
export async function streamGeminiTextWithFallback(
  options: StreamGeminiTextOptions
): Promise<{ status: ApiResponseStatus; fallbackReason?: FallbackReason }> {
  const {
    client,
    model = DEFAULT_GEMINI_MODEL,
    prompt,
    systemInstruction,
    temperature = 0.3,
    fallback,
    simulated,
    timeoutMs,
    onChunk,
  } = options;

  if (!client) {
    const text = simulated ? simulated() : fallback();
    onChunk(text);
    return { status: "simulated" };
  }

  if (typeof client.models.generateContentStream !== "function") {
    const outcome = await callGeminiTextWithFallback(options);
    onChunk(outcome.data);
    return { status: outcome.status, fallbackReason: outcome.fallbackReason };
  }

  let emittedAny = false;
  try {
    await withTimeoutSignal(timeoutMs, async (abortSignal) => {
      const stream = await client.models.generateContentStream!({
        model,
        contents: prompt,
        config: {
          systemInstruction,
          temperature,
          ...(abortSignal ? { abortSignal } : {}),
        },
      });

      for await (const part of stream) {
        const chunk = part?.text;
        if (chunk) {
          emittedAny = true;
          onChunk(chunk);
        }
      }
    });

    if (!emittedAny) {
      onChunk(fallback());
      return { status: "fallback", fallbackReason: "empty_output" };
    }

    return { status: "success" };
  } catch (error) {
    const fallbackReason: FallbackReason = isAbortError(error) ? "timeout" : "gemini_error";
    console.error(
      `[gemini] Stream call failed (${fallbackReason}):`,
      error instanceof Error ? error.message : error
    );
    if (!emittedAny) {
      onChunk(fallback());
    }
    return { status: "fallback", fallbackReason };
  }
}
