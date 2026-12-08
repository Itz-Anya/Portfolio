"use client";

import { useEffect, useState } from "react";
import styles from "../Hero.module.css";

const RANDOM_PFP = "https://random-images-anya.vercel.app/anya";
const FALLBACK_PFP = "/images/pfp.webp";
const TIMEOUT_MS = 2000;

export default function HeroAvatar({ alt }: { alt: string }) {
  const [spins, setSpins] = useState(0);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const url = `${RANDOM_PFP}?t=${Date.now()}`;
    const probe = new window.Image();
    let settled = false;

    const settle = (next: string) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      setSrc(next);
    };

    const timer = window.setTimeout(() => settle(FALLBACK_PFP), TIMEOUT_MS);
    probe.onload = () => settle(url);
    probe.onerror = () => settle(FALLBACK_PFP);
    probe.src = url;

    return () => {
      settled = true;
      window.clearTimeout(timer);
      probe.onload = null;
      probe.onerror = null;
    };
  }, []);

  const face = (label: string) =>
    src ? (
      <img src={src} alt={label} width={640} height={640} decoding="async" onError={() => setSrc(FALLBACK_PFP)} />
    ) : (
      <span className={styles.loading} />
    );

  return (
    <div className={styles.avatar}>
      <div className={styles.drop}>
        <button
          type="button"
          className={styles.coin}
          style={{ transform: `rotateY(${spins * 1080}deg)` }}
          onClick={() => setSpins((n) => n + 1)}
          aria-label="Spin my profile picture"
        >
          <span className={`${styles.face} ${styles.front}`}>{face(alt)}</span>
          <span className={`${styles.face} ${styles.back}`} aria-hidden="true">
            {face("")}
          </span>
        </button>
      </div>
    </div>
  );
}
