"use client";

import { useEffect, useRef, useState } from "react";
import { getTech, type Tech } from "./techData";
import TechOverlay from "./TechOverlay";
import type { OrbitHandle } from "./orbitScene";
import styles from "./SkillsScene.module.css";

type Selected = { tech: Tech; x: number; y: number };

export default function SkillsScene() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<OrbitHandle | null>(null);

  const [selected, setSelected] = useState<Selected | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    (async () => {
      try {
        const { createOrbitScene } = await import("./orbitScene");
        const handle = await createOrbitScene({
          container: stage,
          canvas,
          reducedMotion: reduced,
          onHover: (id, x, y) => {
            const tip = tipRef.current;
            if (!tip) return;
            const tech = id ? getTech(id) : undefined;
            if (!tech) {
              tip.dataset.show = "false";
              return;
            }
            tip.textContent = tech.name;
            tip.style.transform = `translate(${x + 16}px, ${y + 16}px)`;
            tip.dataset.show = "true";
          },
          onSelect: (id, clientX, clientY) => {
            const tech = getTech(id);
            if (tech) setSelected({ tech, x: clientX, y: clientY });
          },
        });
        if (cancelled) {
          handle.dispose();
          return;
        }
        handleRef.current = handle;
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("failed");
      }
    })();

    return () => {
      cancelled = true;
      handleRef.current?.dispose();
      handleRef.current = null;
    };
  }, []);

  useEffect(() => {
    handleRef.current?.setPaused(selected !== null);
  }, [selected]);

  return (
    <div className={styles.wrap}>
      <div ref={stageRef} className={styles.stage}>
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          role="img"
          aria-label="Interactive 3D scene: technology logos on a globe around a black hole. Drag to spin it, tap a logo to open its details."
        />

        <div ref={tipRef} className={styles.tip} data-show="false" aria-hidden="true" />

        {status === "failed" && (
          <p className={styles.status}>
            The 3D view is not available on this device.
          </p>
        )}
      </div>

      {selected && (
        <TechOverlay
          tech={selected.tech}
          origin={{ x: selected.x, y: selected.y }}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
