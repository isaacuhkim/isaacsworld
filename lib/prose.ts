/**
 * Shared prose formatting utilities for backtick template strings.
 * Splits blank-line-separated paragraphs and collapses soft editor line-wraps.
 */

export function splitParagraphs(input?: string | string[]): string[] {
  const chunks = Array.isArray(input) ? input : typeof input === "string" ? [input] : [];
  const result: string[] = [];

  for (const chunk of chunks) {
    if (typeof chunk !== "string") continue;
    for (const para of chunk.trim().split(/\r?\n\s*\r?\n+/)) {
      const cleaned = para.replace(/\s*\r?\n\s*/g, " ").trim();
      if (cleaned) result.push(cleaned);
    }
  }

  return result;
}

export function cleanInlineText(raw?: string): string {
  return String(raw || "").replace(/\s*\r?\n\s*/g, " ").trim();
}

export interface TextSegment {
  text: string;
  italic: boolean;
}

/**
 * Splits a paragraph into plain and *italic* segments safely (no raw HTML injection).
 */
export function parseItalicSegments(rawText: string): TextSegment[] {
  const parts = String(rawText || "").split(/(\*[^*]+\*)/g);
  const segments: TextSegment[] = [];

  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      segments.push({ text: part.slice(1, -1), italic: true });
    } else {
      segments.push({ text: part, italic: false });
    }
  }

  return segments;
}
