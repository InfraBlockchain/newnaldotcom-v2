import { Fragment, type ReactNode } from "react";

// Renders landing copy markup: {aios} becomes the dot wordmark, **text** becomes emphasis.
export function Rich({ text, strong = "font-semibold text-ink" }: { text: string; strong?: string }) {
  const parts = text.split(/(\{aios\}|\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part === "{aios}") return <span key={i} className="aios">aios</span>;
        if (part.startsWith("**")) return <strong key={i} className={strong}>{part.slice(2, -2)}</strong>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

// Plain text for attributes (alt, aria-label, metadata).
export function plain(text: string) {
  return text.replace(/\{aios\}/g, "aios").replace(/\*\*([^*]+)\*\*/g, "$1");
}

export type Children = { children?: ReactNode };
