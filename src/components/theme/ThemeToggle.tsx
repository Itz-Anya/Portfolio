"use client";

import { useEffect, useState } from "react";
import styles from "./ThemeToggle.module.css";

const STORAGE_KEY = "anya-theme";
const BROWSER_COLOR = { day: "#5aa7f5", night: "#0e0924" } as const;

type Theme = "day" | "night";

function currentTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "night" ? "night" : "day";
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BROWSER_COLOR[theme]);
}

export default function ThemeToggle() {
  const [night, setNight] = useState(false);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    setNight(currentTheme() === "night");
    applyTheme(currentTheme());

    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY || (e.newValue !== "day" && e.newValue !== "night")) return;
      applyTheme(e.newValue);
      setNight(e.newValue === "night");
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = () => {
    const next: Theme = currentTheme() === "night" ? "day" : "night";
    applyTheme(next);
    setNight(next === "night");
    setPulse((p) => p + 1);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {

    }
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={night}
      aria-label="Night mode"
      title={night ? "Switch to day mode" : "Switch to night mode"}
      className={styles.toggle}
      onClick={toggle}
    >

      {pulse > 0 && <span key={pulse} className={styles.pulse} aria-hidden="true" />}

      <span className={styles.track} aria-hidden="true">
        <span className={styles.stars}>
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className={styles.clouds}>
          <i />
          <i />
        </span>
      </span>

      <span className={styles.thumb} aria-hidden="true">
        <span className={styles.rays} />
        <span className={styles.craters}>
          <i />
          <i />
          <i />
        </span>
      </span>
    </button>
  );
}
