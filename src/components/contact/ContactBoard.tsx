"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { IconGithub, IconInstagram, IconMail, IconTelegram } from "../icons/AnimatedIcons";
import DetailOverlay from "../overlay/DetailOverlay";
import { useCardOverlay } from "../overlay/useCardOverlay";
import Reveal from "../Reveal";
import { CONTACTS, LOCATION, type Contact } from "./contactData";
import type { Station } from "./earth/types";
import EarthScene from "./EarthScene";
import styles from "./ContactBoard.module.css";

const ICONS: Record<Contact["icon"], (props: { size?: number }) => React.JSX.Element> = {
  telegram: IconTelegram,
  instagram: IconInstagram,
  github: IconGithub,
  mail: IconMail,
};

const STATIONS: Station[] = CONTACTS.map((c) => ({ name: c.label, logo: c.logo }));

const indiaTime = () =>
  new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());

export default function ContactBoard({ header }: { header: ReactNode }) {
  const [selected, setSelected] = useState(CONTACTS[0].label);
  const [time, setTime] = useState("");
  const overlay = useCardOverlay<string>();
  const tiles = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    setTime(indiaTime());
    const timer = setInterval(() => setTime(indiaTime()), 15_000);
    return () => clearInterval(timer);
  }, []);

  const choose = (contact: Contact, origin: HTMLElement | null) => {
    setSelected(contact.label);
    overlay.open(contact.id, origin);
  };

  const chooseByName = (name: string) => {
    const contact = CONTACTS.find((c) => c.label === name);
    if (contact) choose(contact, tiles.current[contact.id] ?? null);
  };

  const current = CONTACTS.find((c) => c.id === overlay.activeKey);
  const CurrentIcon = current ? ICONS[current.icon] : null;
  const caption = `${LOCATION.label.replace(", India", "")} · ${LOCATION.lat.toFixed(2)}°N ${LOCATION.lon.toFixed(2)}°E${time ? ` · ${time}` : ""}`;

  return (
    <div className={styles.layout}>
      <div className={styles.header}>{header}</div>

      <Reveal className={styles.earth} variant="up">
        <div className={styles.frame}>
          <EarthScene home={LOCATION} stations={STATIONS} selected={selected} onSelect={chooseByName} caption={caption} />
        </div>
      </Reveal>

      <Reveal className={styles.contacts} variant="up" delay={0.1}>
        <ul className={styles.list}>
          {CONTACTS.map((c, i) => {
            const Icon = ICONS[c.icon];
            const on = c.label === selected;
            return (
              <li key={c.id} className={styles.item} style={{ "--i": i } as CSSProperties}>
                <button
                  ref={(el) => {
                    tiles.current[c.id] = el;
                  }}
                  type="button"
                  className={styles.tile}
                  data-on={on}
                  aria-label={c.label}
                  aria-pressed={on}
                  onClick={(e) => choose(c, e.currentTarget)}
                  style={{ "--accent": c.color } as CSSProperties}
                >
                  <span className={styles.icon}>
                    <Icon size={34} />
                  </span>
                  <span className={styles.label}>{c.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </Reveal>

      {current && CurrentIcon && (
        <DetailOverlay
          origin={overlay.origin}
          accent={current.color}
          icon={<CurrentIcon size={48} />}
          eyebrow="Contact"
          title={current.label}
          detail={current.handle}
          note={current.note}
          action={{ label: current.cta, href: current.href, external: current.external }}
          onClose={overlay.close}
        />
      )}
    </div>
  );
}
