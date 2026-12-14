import { parseItalicSegments } from "@/lib/prose";

interface FormattedTextProps {
  text: string;
}

export function FormattedText({ text }: FormattedTextProps) {
  const segments = parseItalicSegments(text);

  return (
    <>
      {segments.map((seg, idx) =>
        seg.italic ? <em key={idx}>{seg.text}</em> : <span key={idx}>{seg.text}</span>
      )}
    </>
  );
}
