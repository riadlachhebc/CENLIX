import React from "react";
import Link from "next/link";

/**
 * Renders plain copy that may contain Markdown-style links: [anchor](/path).
 * Internal paths use next/link; external URLs open in a new tab.
 * Kept deliberately tiny: links and **bold** only, no HTML.
 */
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  TOKEN.lastIndex = 0;

  while ((match = TOKEN.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, anchor, href, bold] = match;
    const key = `${match.index}`;

    if (bold) {
      parts.push(
        <strong key={key} className="font-semibold text-brand-black">
          {bold}
        </strong>
      );
    } else if (/^https?:\/\//.test(href)) {
      parts.push(
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-orange-dark underline underline-offset-2 hover:text-brand-black"
        >
          {anchor}
        </a>
      );
    } else {
      parts.push(
        <Link
          key={key}
          href={href}
          className="text-brand-orange-dark underline underline-offset-2 hover:text-brand-black"
        >
          {anchor}
        </Link>
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export default RichText;
