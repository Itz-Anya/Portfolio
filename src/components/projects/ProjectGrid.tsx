"use client";

import { useCallback, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import ProjectImage from "./ProjectImage";
import ProjectModal from "./ProjectModal";
import styles from "./ProjectGrid.module.css";

export default function ProjectGrid({
  projects,
  variant = "all",
  loading = false,
  placeholders = 4,
}: {
  projects: Project[];
  variant?: "all" | "home";
  loading?: boolean;
  placeholders?: number;
}) {
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const [open, setOpen] = useState<number | null>(null);

  const getTile = useCallback((i: number) => tiles.current[i] ?? null, []);

  return (
    <section
      className={`${styles.wrap} ${variant === "home" ? styles.home : ""}`}
      aria-label={variant === "home" ? "Featured projects" : "All projects"}
    >
      <ul className={styles.grid} aria-busy={loading}>
        {loading &&
          Array.from({ length: placeholders }, (_, i) => (
            <li key={`ph-${i}`} className={styles.ghost} aria-hidden="true">
              <span className={styles.skeleton} />
            </li>
          ))}
        {!loading &&
          projects.map((p, i) => (
            <li key={`${p.title}-${i}`} className={styles.item} style={{ "--i": Math.min(i, 14) } as CSSProperties}>
              <button
                ref={(el) => {
                  tiles.current[i] = el;
                }}
                type="button"
                className={styles.tile}
                aria-haspopup="dialog"
                aria-label={`${p.title} - view details`}
                onClick={() => setOpen(i)}
              >
                <span className={styles.thumb}>
                  <ProjectImage src={p.image} title={p.title} className={styles.image} />
                  {p.featured && <span className={styles.star}>Featured</span>}
                  <span className={styles.shine} aria-hidden="true" />
                </span>
                <span className={styles.name}>{p.title}</span>
                <span className={styles.meta}>{p.tags.slice(0, 2).join(" / ")}</span>
              </button>
            </li>
          ))}
      </ul>

      {open !== null && (
        <ProjectModal
          projects={projects}
          index={open}
          getTile={getTile}
          onNavigate={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  );
}
