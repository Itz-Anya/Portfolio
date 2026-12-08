"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import { trapTab, useDialogLifecycle, useFreshClickGuard } from "../overlay/dialog";
import type { Tech } from "./techData";
import TechLogo from "./TechLogo";
import SakuraFlower from "./SakuraFlower";
import styles from "./TechOverlay.module.css";

const PETALS: [number, number, number, number][] = [
  [6, 0, 9, 14],
  [16, 2.2, 11, 10],
  [27, 4.5, 10, 16],
  [38, 1.1, 12, 11],
  [49, 5.8, 9.5, 13],
  [58, 3.2, 11.5, 15],
  [69, 0.6, 10.5, 10],
  [78, 6.4, 9, 14],
  [88, 2.8, 12, 12],
  [95, 4.1, 10, 9],
];

export default function TechOverlay({
  tech,
  origin,
  onClose,
}: {
  tech: Tech;

  origin: { x: number; y: number };
  onClose: () => void;
}) {
  const titleId = useId();
  const plaqueRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [closing, setClosing] = useState(false);
  const isFresh = useFreshClickGuard();

  const close = useCallback(() => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(onClose, 220);
  }, [closing, onClose]);

  useLayoutEffect(() => {
    const el = plaqueRef.current;
    if (!el) return;
    el.style.transformOrigin = `${origin.x - el.offsetLeft}px ${origin.y - el.offsetTop}px`;
  }, [origin]);

  useDialogLifecycle(closeRef, () => null);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  const age = new Date().getFullYear() - tech.year;
  const vars = { "--accent": tech.accent, "--tint": tech.tint } as CSSProperties;

  return createPortal(
    <div
      className={`${styles.backdrop} ${closing ? styles.closing : ""}`}
      style={vars}
      onClickCapture={(e) => {
        if (isFresh()) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      onClick={close}
    >
      <div className={styles.rain} aria-hidden="true">
        {PETALS.map(([left, delay, dur, size], i) => (
          <span
            key={i}
            className={styles.petal}
            style={
              {
                left: `${left}%`,
                width: size,
                height: size * 1.25,
                animationDelay: `${delay}s`,
                animationDuration: `${dur}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <article
        ref={plaqueRef}
        className={styles.plaque}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => trapTab(plaqueRef.current, e)}
      >

        <svg className={styles.cord} viewBox="0 0 160 112" aria-hidden="true">
          <path d="M38 0C52 40 68 70 80 92" fill="none" stroke="#e0567f" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M122 0C108 40 92 70 80 92" fill="none" stroke="#f08ab8" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M38 0C52 40 68 70 80 92M122 0C108 40 92 70 80 92" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="3 6" strokeLinecap="round" />
          <circle cx="80" cy="92" r="6.5" fill="#e0567f" />
          <g className={styles.bell}>
            <path d="M80 96c-6 0-8 5-8 9h16c0-4-2-9-8-9Z" fill="#ffc34d" stroke="#d99a1e" strokeWidth="1.2" />
            <circle cx="80" cy="108" r="2" fill="#d99a1e" />
          </g>
        </svg>

        <div className={styles.frame}>
          <div className={styles.paper}>
            <SakuraFlower className={styles.watermark} />

            <button
              ref={closeRef}
              type="button"
              className={styles.close}
              aria-label="Close details"
              onClick={close}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M6 6 18 18M18 6 6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </button>

            <div className={styles.body}>
              <div className={styles.seal}>
                <span className={styles.sealRingA} />
                <span className={styles.sealRingB} />
                <div className={styles.sealCore}>
                  <TechLogo tech={tech} size={56} />
                </div>
              </div>

              <p className={styles.kind}>{tech.kind}</p>
              <h3 id={titleId} className={styles.name}>
                {tech.name}
              </h3>
              <p className={styles.tagline}>{tech.tagline}</p>

              <div className={styles.divider} aria-hidden="true">
                <i />
                <SakuraFlower className={styles.dividerFlower} size={22} />
                <i />
              </div>

              <p className={styles.about}>{tech.about}</p>

              <dl className={styles.facts}>
                <div>
                  <dt>First release</dt>
                  <dd>{tech.year}</dd>
                </div>
                <div>
                  <dt>Age</dt>
                  <dd>{age} yrs</dd>
                </div>
                <div>
                  <dt>Type</dt>
                  <dd>{tech.kind}</dd>
                </div>
              </dl>

              <ul className={styles.tags}>
                {tech.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              {tech.note && <blockquote className={styles.note}>{tech.note}</blockquote>}

              <a className={styles.visit} href={tech.url} target="_blank" rel="noopener noreferrer">
                <span>Visit official site</span>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </article>
    </div>,
    document.body,
  );
}
