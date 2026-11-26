/**
 * Prompt-injection defense utilities.
 * Strips ASCII control characters, neutralizes XML-like delimiter breakouts,
 * normalizes whitespace, and enforces strict length caps on untrusted user strings.
 */

// eslint-disable-next-line no-control-regex
const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

const DELIMITER_BREAKOUT_RE =
  /<\/?(?:user_question|storm_context|scenario_data|synoptic_input|system|assistant|instruction|prompt)[^>]*>/gi;

export function sanitizePromptText(raw: string | undefined, maxLength = 500): string {
  if (!raw) return "";
  const cleaned = raw
    .replace(CONTROL_CHARS_RE, " ")
    .replace(DELIMITER_BREAKOUT_RE, "[filtered-tag]")
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();

  if (cleaned.length <= maxLength) {
    return cleaned;
  }
  return cleaned.slice(0, maxLength).trim();
}
