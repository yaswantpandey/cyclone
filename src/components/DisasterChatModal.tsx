import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import { CycloneSystem, SurgeMetrics, RainfallMetrics } from "../types/cyclone";
import ChatBubbleOutlineRounded from "@mui/icons-material/ChatBubbleOutlineRounded";
import SendRounded from "@mui/icons-material/SendRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import AutoAwesomeRounded from "@mui/icons-material/AutoAwesomeRounded";
import { AccessibleModal } from "./common/AccessibleModal";

interface DisasterChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  cyclone: CycloneSystem;
  surgeMetrics: SurgeMetrics;
  rainfallMetrics: RainfallMetrics;
}

interface ChatMessage {
  id: string;
  sender: "user" | "gemini";
  text: string;
  timestamp: string;
}

const QUICK_PROMPTS = [
  "🎒 What should we pack in our storm safety bag?",
  "🌊 How high will the ocean waves get?",
  "⚡ Why do power companies turn off electricity?",
  "🐶 How do we keep our pets safe during high winds?",
];

async function readEventStream(
  body: ReadableStream<Uint8Array>,
  onChunk: (chunk: string) => void
): Promise<boolean> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let receivedChunk = false;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const frames = buffer.split("\n\n");
    buffer = frames.pop() ?? "";
    for (const frame of frames) {
      const line = frame.trim();
      if (!line.startsWith("data:")) continue;
      try {
        const evt = JSON.parse(line.slice(5).trim()) as { chunk?: string };
        if (evt.chunk) {
          receivedChunk = true;
          onChunk(evt.chunk);
        }
      } catch {
        // Ignore partial or malformed SSE frame
      }
    }
  }

  return receivedChunk;
}

export const DisasterChatModal: React.FC<DisasterChatModalProps> = ({
  isOpen,
  onClose,
  cyclone,
  surgeMetrics,
  rainfallMetrics,
}) => {
  const msgCounterRef = useRef(1);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "gemini",
      text: `Hi there! 👋 I'm your friendly Storm Safety Guide for Cyclone ${cyclone.name}. We're watching winds of ${cyclone.maxWindSpeedKmph} km/h and coastal waves rising +${surgeMetrics.totalWaterLevelMeters}m above normal. How can I help you and your family prepare today?`,
      timestamp: "Ready",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isSending, setIsSending] = useState(false);

  const allocateId = (prefix: string): string => {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  };

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query || isSending) return;

    const nowLabel = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg: ChatMessage = {
      id: allocateId("user"),
      sender: "user",
      text: query,
      timestamp: nowLabel,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsSending(true);

    try {
      const res = await fetch("/api/gemini/disaster-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream, application/json",
        },
        body: JSON.stringify({
          message: query,
          cyclone,
          surgeMetrics,
          rainfallMetrics,
        }),
      });

      const contentType = res.headers?.get?.("content-type") ?? "";
      if (contentType.includes("text/event-stream") && res.body) {
        const replyId = allocateId("gemini");
        setMessages((prev) => [
          ...prev,
          { id: replyId, sender: "gemini", text: "", timestamp: nowLabel },
        ]);

        const gotChunks = await readEventStream(res.body, (chunk) => {
          setMessages((prev) =>
            prev.map((m) => (m.id === replyId ? { ...m, text: m.text + chunk } : m))
          );
        });

        if (!gotChunks) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === replyId
                ? {
                    ...m,
                    text: "Stay indoors away from windows! Keep fresh drinking water and flashlights handy.",
                  }
                : m
            )
          );
        }
      } else {
        const data = await res.json();
        const aiReply: ChatMessage = {
          id: allocateId("gemini"),
          sender: "gemini",
          text:
            data.reply ||
            "Stay indoors away from windows! Keep fresh drinking water and flashlights handy.",
          timestamp: nowLabel,
        };
        setMessages((prev) => [...prev, aiReply]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: allocateId("gemini-fallback"),
          sender: "gemini",
          text: `Great question! For "${query}", the most important thing is to stay inside a sturdy shelter away from large windows, keep your phone and flashlights fully charged, and make sure you have plenty of clean bottled water. Follow official IMD/NDMA updates and call 112 in an emergency.`,
          timestamp: nowLabel,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <AccessibleModal
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="chat-modal-title"
      containerClassName="bg-white border-t-2 sm:border-2 border-sky-100 rounded-t-3xl sm:rounded-3xl max-w-2xl w-full h-[88vh] sm:h-[600px] flex flex-col overflow-hidden text-xs font-sans shadow-2xl"
    >
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-sky-50/70">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-white shadow-xs text-sky-700">
              <ChatBubbleOutlineRounded fontSize="medium" />
            </div>
            <div>
              <h2
                id="chat-modal-title"
                className="font-extrabold text-slate-900 text-sm sm:text-base flex items-center gap-1.5 flex-wrap"
              >
                <span>Friendly Storm Safety Guide</span>
                <span className="text-[10px] bg-sky-100 text-sky-900 font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                  <AutoAwesomeRounded fontSize="inherit" />
                  <span>AI Guide</span>
                </span>
              </h2>
              <p className="text-xs text-slate-700">
                AI-generated — follow official IMD/NDMA guidance · India Emergency: <strong>112</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close storm safety guide"
            onClick={onClose}
            className="text-slate-600 hover:text-slate-900 w-8 h-8 rounded-full hover:bg-white flex items-center justify-center text-sm font-bold cursor-pointer transition-colors"
          >
            <CloseRounded fontSize="small" />
          </button>
        </div>

        <div
          className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/50"
          aria-live="polite"
          aria-relevant="additions text"
        >
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                  m.sender === "user"
                    ? "bg-sky-700 text-white shadow-xs rounded-br-xs"
                    : "bg-white border border-slate-200 text-slate-800 shadow-xs rounded-bl-xs"
                }`}
              >
                <div>{m.text}</div>
                <div
                  className={`text-[10px] mt-1.5 text-right ${
                    m.sender === "user" ? "text-sky-100" : "text-slate-600"
                  }`}
                >
                  {m.timestamp}
                </div>
              </div>
            </motion.div>
          ))}

          {isSending && (
            <div className="p-3.5 rounded-2xl bg-white border border-sky-200 space-y-1 text-xs text-sky-900 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-600 animate-ping" aria-hidden="true" />
              <span>Thinking of the best safety tip for you...</span>
            </div>
          )}
        </div>

        <div className="px-4 py-2 border-t border-slate-100 bg-white flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
          <span className="font-bold text-slate-600 shrink-0 text-[11px]">Ideas:</span>
          {QUICK_PROMPTS.map((qp, idx) => (
            <motion.button
              key={idx}
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSend(qp)}
              className="px-3 py-1 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors"
            >
              {qp}
            </motion.button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 border-t border-slate-100 bg-white flex items-center gap-2"
        >
          <label htmlFor="storm-guide-input" className="sr-only">
            Ask a storm safety question
          </label>
          <input
            id="storm-guide-input"
            type="text"
            placeholder="Ask a question about the storm, flood safety, or supplies..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 font-medium"
          />
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={!inputText.trim() || isSending}
            className="px-4 py-2 bg-sky-700 hover:bg-sky-800 text-white rounded-xl text-xs sm:text-sm font-bold transition-all disabled:opacity-50 cursor-pointer shadow-xs flex items-center gap-1"
          >
            <SendRounded fontSize="small" />
            <span>Send</span>
          </motion.button>
        </form>
    </AccessibleModal>
  );
};
