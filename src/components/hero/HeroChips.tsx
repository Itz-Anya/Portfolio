"use client";

import type { ReactNode } from "react";
import { IconBook, IconCode, IconOrbit } from "../icons/AnimatedIcons";
import DetailOverlay, { type OverlayAction } from "../overlay/DetailOverlay";
import { useCardOverlay } from "../overlay/useCardOverlay";
import styles from "../Hero.module.css";

export type Highlight = {
  label: string;
  icon: "code" | "orbit" | "book";

  note: string;
  action: OverlayAction;
};

const ICONS: Record<Highlight["icon"], (props: { size?: number }) => ReactNode> = {
  code: IconCode,
  orbit: IconOrbit,
  book: IconBook,
};

const ACCENTS = ["#8a2fc9", "#d9348a", "#e0479e"];

export default function HeroChips({ items, delay }: { items: Highlight[]; delay: number }) {
  const overlay = useCardOverlay<string>();
  const current = items.find((item) => item.label === overlay.activeKey);
  const CurrentIcon = current ? ICONS[current.icon] : null;

  return (
    <>
      <ul className={styles.chips}>
        {items.map((item, i) => {
          const Icon = ICONS[item.icon];
          return (
            <li key={item.label} className={`${styles.chipItem} ${styles.rise}`} style={{ animationDelay: `${delay + i * 0.15}s` }}>
              <button type="button" className={styles.chip} onClick={(e) => overlay.open(item.label, e.currentTarget)}>
                <span className={styles.chipIcon}>
                  <Icon size={26} />
                </span>
                <span>{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {current && CurrentIcon && (
        <DetailOverlay
          origin={overlay.origin}
          accent={ACCENTS[items.indexOf(current) % ACCENTS.length]}
          icon={<CurrentIcon size={48} />}
          eyebrow="Highlight"
          title={current.label}
          note={current.note}
          action={current.action}
          onClose={overlay.close}
        />
      )}
    </>
  );
}
