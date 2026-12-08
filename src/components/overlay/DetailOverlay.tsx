"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight } from "../projects/Arrow";
import { scrollToSection } from "../scroll/sectionNav";
import { trapTab, useDialogLifecycle, useFreshClickGuard } from "./dialog";
import { growFrom, shrinkTo } from "./motion";
import styles from "./DetailOverlay.module.css";

export type OverlayAction = {
  label: string;

  href?: string;

  section?: string;
  external?: boolean;
};

export type DetailOverlayProps = {

  origin: HTMLElement | null;
  accent: string;
  icon: ReactNode;
  eyebrow: string;
  title: string;

  detail?: string;
  note?: string;
  action?: OverlayAction;
  onClose: () => void;
};

export default function DetailOverlay({ origin, accent, icon, eyebrow, title, detail, note, action, onClose }: DetailOverlayProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [closing, setClosing] = useState(false);
  const isFresh = useFreshClickGuard();

  useLayoutEffect(() => {
    if (dialogRef.current) growFrom(dialogRef.current, origin);

  }, []);

  const close = useCallback(
    (after?: () => void) => {
      if (closing) return;
      setClosing(true);
      const finish = () => {
        onClose();
        if (after) window.setTimeout(after, 80);
      };
      const el = dialogRef.current;
      if (el) shrinkTo(el, origin, finish);
      else finish();
    },
    [closing, onClose, origin],
  );

  useDialogLifecycle(closeRef, () => origin);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  const onAction = (e: MouseEvent<HTMLAnchorElement>) => {
    const id = action?.section;
    if (!id) return;
    e.preventDefault();
    close(() => scrollToSection(id));
  };

  return createPortal(
    <div
      className={`${styles.backdrop} ${closing ? styles.closing : ""}`}
      onClickCapture={(e) => {

        if (isFresh()) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      onClick={() => close()}
    >
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        style={{ "--accent": accent } as CSSProperties}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => trapTab(dialogRef.current, e)}
      >
        <button ref={closeRef} type="button" className={styles.close} aria-label="Close" onClick={() => close()}>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
            <path d="M6 6 18 18M18 6 6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </button>

        <div className={styles.top} aria-hidden="true">
          <span className={`${styles.spark} ${styles.sparkA}`} />
          <span className={`${styles.spark} ${styles.sparkB}`} />
          <span className={`${styles.spark} ${styles.sparkC}`} />
          <div className={styles.stage}>
            <span className={styles.ripple} />
            <span className={`${styles.ripple} ${styles.rippleLate}`} />
            <span className={styles.orb}>{icon}</span>
          </div>
        </div>

        <div className={styles.body}>
          <p className={styles.eyebrow} style={{ "--s": 0 } as CSSProperties}>
            {eyebrow}
          </p>
          <h3 id={titleId} className={styles.title} style={{ "--s": 1 } as CSSProperties}>
            {title}
          </h3>
          {detail && (
            <p className={styles.detail} style={{ "--s": 2 } as CSSProperties}>
              {detail}
            </p>
          )}
          {note && (
            <p className={styles.note} style={{ "--s": 3 } as CSSProperties}>
              {note}
            </p>
          )}
          {action && (
            <a
              className={styles.action}
              href={action.section ? "/" : action.href}
              style={{ "--s": 4 } as CSSProperties}
              onClick={onAction}
              {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <span>{action.label}</span>
              <ArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
