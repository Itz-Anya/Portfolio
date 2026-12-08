"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import styles from "./Typewriter.module.css";

export default function Typewriter({
  text,
  speed = 55,
  delay = 0,
  caret = "auto",
  caretColor,
  className,
}: {
  text: string;
  speed?: number;
  delay?: number;
  caret?: "auto" | "always" | "none";
  caretColor?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.4, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      return;
    }

    let timer = 0;
    let n = 0;
    const step = () => {
      n += 1;
      setCount(n);
      if (n < text.length) timer = window.setTimeout(step, speed * (0.65 + Math.random() * 0.7));
    };
    timer = window.setTimeout(step, delay);
    return () => window.clearTimeout(timer);
  }, [visible, text, speed, delay]);

  const done = count >= text.length;

  useEffect(() => {
    if (!done || caret !== "auto" || count === 0) return;
    const a = window.setTimeout(() => setLeaving(true), 1400);
    const b = window.setTimeout(() => setGone(true), 1950);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [done, caret, count]);

  const start = count > 0 ? text.lastIndexOf(" ", count - 1) + 1 : 0;
  let end = text.indexOf(" ", count);
  if (end === -1) end = text.length;
  const before = text.slice(0, start);
  const typedWord = text.slice(start, count);
  const restWord = text.slice(count, end);
  const after = text.slice(end);

  const showCaret = caret !== "none" && visible && !gone;
  const style = caretColor ? ({ "--caret": caretColor } as CSSProperties) : undefined;

  return (
    <span ref={ref} className={className} style={style}>
      <span className={styles.sr}>{text}</span>
      <span aria-hidden="true">{before}</span>
      <span className={styles.word} aria-hidden="true">
        {typedWord}
        {showCaret && <span className={styles.caret} data-typing={!done} data-leaving={leaving} />}
        <span className={styles.rest} data-tw="rest">
          {restWord}
        </span>
      </span>
      <span className={styles.rest} data-tw="rest" aria-hidden="true">
        {after}
      </span>
    </span>
  );
}
