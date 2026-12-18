"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import type { Project } from "@/data/projects";
import { trapTab, useDialogLifecycle } from "../overlay/dialog";
import { growFrom, shrinkTo } from "../overlay/motion";
import ProjectImage from "./ProjectImage";
import { ArrowRight, ArrowUpRight } from "./Arrow";
import styles from "./ProjectModal.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

export default function ProjectModal({
  projects,
  index,
  getTile,
  onNavigate,
  onClose,
}: {
  projects: Project[];
  index: number;
  getTile: (i: number) => HTMLElement | null;
  onNavigate: (i: number) => void;
  onClose: () => void;
}) {
  const n = projects.length;
  const p = projects[index];
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [closing, setClosing] = useState(false);
  const [dir, setDir] = useState<1 | -1>(1);

  const indexRef = useRef(index);
  indexRef.current = index;

  useLayoutEffect(() => {
    if (dialogRef.current) growFrom(dialogRef.current, getTile(indexRef.current));

  }, []);

  const close = useCallback(() => {
    if (closing) return;
    setClosing(true);
    const el = dialogRef.current;
    if (el) shrinkTo(el, getTile(indexRef.current), onClose);
    else onClose();
  }, [closing, getTile, onClose]);

  const go = useCallback(
    (d: 1 | -1) => {
      setDir(d);
      onNavigate((index + d + n) % n);
    },
    [index, n, onNavigate],
  );

  useDialogLifecycle(closeRef, () => getTile(indexRef.current));

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, go]);

  return createPortal(
    <div className={`${styles.backdrop} ${closing ? styles.closing : ""}`} onClick={close}>
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => trapTab(dialogRef.current, e)}
      >
        <button ref={closeRef} type="button" className={styles.close} aria-label="Close details" onClick={close}>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
            <path d="M6 6 18 18M18 6 6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </button>

        <div className={styles.scroll}>
          <div className={styles.slide} key={index} style={{ "--dir": dir } as CSSProperties}>
            <div className={styles.hero} style={{ "--s": 0 } as CSSProperties}>
              <ProjectImage src={p.image} title={p.title} className={styles.heroImg} />
              <span className={styles.heroShade} aria-hidden="true" />
              <span className={styles.chip}>
                {pad(index + 1)} / {pad(n)}
              </span>
              {p.featured && <span className={styles.badge}>Featured</span>}
            </div>

            <div className={styles.body}>
              <h3 id={titleId} className={styles.title} style={{ "--s": 1 } as CSSProperties}>
                {p.title}
              </h3>
              <ul className={styles.tags} aria-label="Technologies" style={{ "--s": 2 } as CSSProperties}>
                {p.tags.map((t, k) => (
                  <li key={t} style={{ "--k": k } as CSSProperties}>
                    {t}
                  </li>
                ))}
              </ul>
              <p className={styles.text} style={{ "--s": 3 } as CSSProperties}>
                {p.description.trim()}
              </p>
              <div className={styles.actions} style={{ "--s": 4 } as CSSProperties}>
                {p.liveUrl && (
                  <a className={styles.primary} href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                    <span>Open project</span>
                    <ArrowUpRight />
                  </a>
                )}
                {p.repoUrl && (
                  <a className={styles.ghost} href={p.repoUrl} target="_blank" rel="noopener noreferrer">
                    Source code
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.nav}>
          <button type="button" className={styles.step} onClick={() => go(-1)} aria-label="Previous project">
            <span className={styles.flip}>
              <ArrowRight />
            </span>
          </button>
          <p className={styles.counter} aria-live="polite">
            {pad(index + 1)} <span>/ {pad(n)}</span>
          </p>
          <button type="button" className={styles.step} onClick={() => go(1)} aria-label="Next project">
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
