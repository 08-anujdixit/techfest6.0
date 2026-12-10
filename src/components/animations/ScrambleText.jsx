import { useEffect, useState } from "react";

const GLYPHS = "01<>/\\{}[]#$%&*+=?";
const rndGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
const scramble = (text) =>
  text
    .split("")
    .map((c) => (c === " " ? c : rndGlyph()))
    .join("");

/**
 * Decrypts `text` from random glyphs into the real characters, left to right.
 * `delay` staggers lines; changing `runKey` replays the effect.
 * Layout is reserved by an invisible copy of the real text, so nothing jumps.
 */
const ScrambleText = ({
  text,
  as: Tag = "p",
  className = "",
  wrapperClassName = "",
  delay = 0,
  runKey = 0,
  charDelay = 28,
  duration = 450,
}) => {
  const [out, setOut] = useState(() => scramble(text));

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setOut(text);
      return;
    }

    const start = performance.now();
    const total = delay + (text.length - 1) * charDelay + duration;
    let raf = 0;
    let last = 0;

    const tick = (now) => {
      const t = now - start;

      if (t >= total) {
        setOut(text);
        return;
      }

      if (now - last > 45) {
        last = now;
        const local = t - delay;
        let s = "";
        for (let i = 0; i < text.length; i++) {
          const c = text[i];
          if (c === " ") s += c;
          else s += local >= i * charDelay + duration ? c : rndGlyph();
        }
        setOut(s);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, delay, runKey, charDelay, duration]);

  return (
    <Tag className={`relative ${wrapperClassName}`}>
      <span className="sr-only">{text}</span>
      {/* invisible real text keeps the layout stable */}
      <span aria-hidden="true" className={`invisible block ${className}`}>
        {text}
      </span>
      <span
        aria-hidden="true"
        className={`absolute inset-0 block ${className}`}
      >
        {out}
      </span>
    </Tag>
  );
};

export default ScrambleText;