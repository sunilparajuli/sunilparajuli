"use client";
import { useEffect, useState } from "react";

export default function RotatingWord({ words, interval = 2600 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  const word = words[i];
  return (
    <span className="rotating-word">
      <span className="sr-only">{words.join(", ")}</span>
      <span key={word} aria-hidden="true" className="rotating-chars">
        {[...word].map((c, n) => (
          <span key={n} className="char-in" style={{ animationDelay: `${n * 45}ms` }}>
            {c}
          </span>
        ))}
      </span>
      <span className="rotating-underline" aria-hidden="true" />
    </span>
  );
}
