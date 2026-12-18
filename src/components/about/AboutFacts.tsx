"use client";

import type { ReactNode } from "react";
import { IconCake, IconCap, IconPin, IconUser } from "../icons/AnimatedIcons";
import DetailOverlay, { type OverlayAction } from "../overlay/DetailOverlay";
import { useCardOverlay } from "../overlay/useCardOverlay";
import styles from "../About.module.css";

export type Fact = {
  label: string;
  value: string;
  icon: "user" | "cake" | "cap" | "pin";
  tone: "pink" | "plum";

  note: string;
  action?: OverlayAction;
};

const ICONS: Record<Fact["icon"], (props: { size?: number }) => ReactNode> = {
  user: IconUser,
  cake: IconCake,
  cap: IconCap,
  pin: IconPin,
};

const ACCENT = { pink: "#d9348a", plum: "#8a2fc9" } as const;

export default function AboutFacts({ facts }: { facts: Fact[] }) {
  const overlay = useCardOverlay<string>();
  const current = facts.find((fact) => fact.label === overlay.activeKey);
  const CurrentIcon = current ? ICONS[current.icon] : null;

  return (
    <>
      <ul className={styles.facts}>
        {facts.map((fact) => {
          const Icon = ICONS[fact.icon];
          return (
            <li key={fact.label} className={styles.factItem}>
              <button type="button" className={styles.fact} onClick={(e) => overlay.open(fact.label, e.currentTarget)}>
                <span className={styles.factIcon}>
                  <Icon size={28} />
                </span>
                <span className={styles.factLabel}>{fact.label}</span>
                <span className={`${styles.factValue} ${fact.tone === "pink" ? styles.pink : styles.plum}`}>{fact.value}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {current && CurrentIcon && (
        <DetailOverlay
          origin={overlay.origin}
          accent={ACCENT[current.tone]}
          icon={<CurrentIcon size={48} />}
          eyebrow={current.label}
          title={current.value}
          note={current.note}
          action={current.action}
          onClose={overlay.close}
        />
      )}
    </>
  );
}
