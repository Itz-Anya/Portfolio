"use client";

import { useEffect, useRef, useState } from "react";
import { MIN_ZOOM, limitZoom } from "./earth/config";
import { warmEarth } from "./earth/preload";
import type { EarthHome, EarthState, Station } from "./earth/types";
import styles from "./EarthScene.module.css";

export default function EarthScene({
  home,
  stations,
  selected,
  onSelect,
  caption,
}: {
  home: EarthHome;
  stations: Station[];
  selected: string;
  onSelect: (name: string) => void;
  caption: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const earth = useRef<EarthState>({ selected, aim: false, zoom: MIN_ZOOM });
  const selectRef = useRef(onSelect);
  const [status, setStatus] = useState<"idle" | "ready" | "failed">("idle");

  useEffect(() => {
    selectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    const state = earth.current;
    if (state.selected !== selected) {
      state.aim = true;
      state.zoom = MIN_ZOOM;
    }
    state.selected = selected;
  }, [selected]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    let teardown: (() => void) | undefined;
    let started = false;

    const boot = async () => {
      if (started) return;
      started = true;
      try {
        const { mountEarth } = await import("./earth/mountEarth");
        const dispose = await mountEarth(
          host,
          {
            home,
            stations,
            state: earth.current,
            onSelect: (name) => selectRef.current(name),
            onReady: () => setStatus("ready"),
          },
          () => cancelled,
        );
        if (cancelled) dispose();
        else teardown = dispose;
      } catch {
        if (!cancelled) setStatus("failed");
      }
    };

    const idle = window.requestIdleCallback ?? ((callback: () => void) => window.setTimeout(callback, 800));
    idle(warmEarth);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          io.disconnect();
          void boot();
        }
      },
      { rootMargin: "900px" },
    );
    io.observe(host);

    return () => {
      cancelled = true;
      io.disconnect();
      teardown?.();
    };
  }, [home, stations]);

  const stepZoom = (factor: number) => {
    earth.current.zoom = limitZoom(earth.current.zoom * factor);
  };
  const reset = () => {
    earth.current.zoom = MIN_ZOOM;
    earth.current.aim = true;
  };

  return (
    <div className={styles.wrap}>
      <div ref={hostRef} className={styles.sky} aria-hidden="true" />

      {status === "failed" && (
        <p className={styles.failed}>The 3D Earth could not load. It needs an internet connection, but the links below still work.</p>
      )}

      {status === "ready" && (
        <>
          <div className={styles.controls}>
            <button type="button" onClick={() => stepZoom(1.3)} aria-label="Zoom in">
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <button type="button" onClick={() => stepZoom(1 / 1.3)} aria-label="Zoom out">
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                <path d="M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <button type="button" onClick={reset} aria-label="Reset view">
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                <path
                  d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5M3 2.5v3h3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          <p className={styles.chip}>{caption}</p>
        </>
      )}
    </div>
  );
}
