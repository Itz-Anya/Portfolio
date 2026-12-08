import { useId } from "react";
import styles from "./AnimatedIcons.module.css";

type IconProps = { size?: number; className?: string };

const LAV = "#ede4ff";
const PUR = "#7c3aed";
const PINK = "#ec4899";
const PINK_L = "#ffd9ec";

function Svg({
  size = 32,
  className,
  children,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className={`${styles.icon} ${className ?? ""}`}
    >
      {children}
    </svg>
  );
}

export function IconUser(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M5 28.5c.9-5.6 5.4-8.6 11-8.6s10.1 3 11 8.6Z"
        fill={PINK_L}
        stroke={PUR}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="11.5" r="6.2" fill={LAV} stroke={PUR} strokeWidth="1.6" />
      <g className={styles.blink}>
        <ellipse cx="13.6" cy="11.4" rx="0.9" ry="1.3" fill={PUR} />
        <ellipse cx="18.4" cy="11.4" rx="0.9" ry="1.3" fill={PUR} />
      </g>
      <path
        d="M14.2 14.3c1.1.9 2.5.9 3.6 0"
        stroke={PINK}
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="11.6" cy="14" r="1" fill={PINK} opacity="0.35" />
      <circle cx="20.4" cy="14" r="1" fill={PINK} opacity="0.35" />
    </Svg>
  );
}

export function IconCake(props: IconProps) {
  return (
    <Svg {...props}>
      <ellipse cx="16" cy="28.6" rx="12" ry="1.5" fill={PUR} opacity="0.15" />
      <rect x="5" y="18" width="22" height="9.5" rx="3.5" fill={PINK_L} stroke={PUR} strokeWidth="1.6" />
      <path
        d="M5 21.6c2 2 3.5 2 5.5 0s3.5-2 5.5 0 3.5 2 5.5 0 3.5-2 5.5 0"
        fill="none"
        stroke={PINK}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {[10.9, 16, 21.1].map((x) => (
        <rect key={x} x={x - 1.1} y="12.5" width="2.2" height="5.5" rx="1" fill={PUR} />
      ))}
      <path className={`${styles.flame} ${styles.f1}`} d="M10.9 6.2c1.5 1.6 1.9 2.8 0 4.2-1.9-1.4-1.5-2.6 0-4.2Z" fill="#fbbf24" />
      <path className={`${styles.flame} ${styles.f2}`} d="M16 6.2c1.5 1.6 1.9 2.8 0 4.2-1.9-1.4-1.5-2.6 0-4.2Z" fill="#fbbf24" />
      <path className={`${styles.flame} ${styles.f3}`} d="M21.1 6.2c1.5 1.6 1.9 2.8 0 4.2-1.9-1.4-1.5-2.6 0-4.2Z" fill="#fbbf24" />
    </Svg>
  );
}

export function IconCap(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M8 16.2v5.3c0 1.9 3.6 3.7 8 3.7s8-1.8 8-3.7v-5.3"
        fill={PINK_L}
        stroke={PUR}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M16 5.5 30 12.5 16 19.5 2 12.5Z" fill={LAV} stroke={PUR} strokeWidth="1.6" strokeLinejoin="round" />
      <g className={styles.swing}>
        <path d="M28 13v8" stroke={PINK} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="28" cy="22.6" r="1.8" fill={PINK} />
      </g>
    </Svg>
  );
}

export function IconPin(props: IconProps) {
  const id = useId();
  return (
    <Svg {...props}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f472b6" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      <ellipse className={styles.pinShadow} cx="16" cy="29" rx="5" ry="1.3" fill={PUR} opacity="0.25" />
      <g className={styles.bounce}>
        <path
          d="M16 27S6.5 19 6.5 12.5a9.5 9.5 0 0 1 19 0C25.5 19 16 27 16 27Z"
          fill={`url(#${id})`}
          stroke={PUR}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="12.5" r="3.6" fill="#fff" />
      </g>
    </Svg>
  );
}

export function IconCode(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="5" width="26" height="22" rx="6" fill={LAV} stroke={PUR} strokeWidth="1.6" />
      <circle cx="8" cy="10" r="1" fill={PINK} />
      <circle cx="11.5" cy="10" r="1" fill={PUR} opacity="0.5" />
      <path d="M12.5 15.5 9.5 18.5l3 3" fill="none" stroke={PUR} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19.5 15.5l3 3-3 3" fill="none" stroke={PUR} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect className={styles.cursor} x="15.1" y="15.5" width="1.8" height="6" rx="0.9" fill={PINK} />
    </Svg>
  );
}

export function IconOrbit(props: IconProps) {
  const id = useId();
  return (
    <Svg {...props}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f472b6" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="11" fill="none" stroke={PUR} strokeWidth="1.2" strokeDasharray="2 3.5" opacity="0.5" />
      <circle cx="16" cy="16" r="4.4" fill={`url(#${id})`} stroke={PUR} strokeWidth="1.4" />
      <g className={styles.orbit}>
        <circle cx="16" cy="5" r="2.4" fill={PINK} />
        <circle cx="25.5" cy="21.5" r="2.2" fill={LAV} stroke={PUR} strokeWidth="1.3" />
        <circle cx="6.5" cy="21.5" r="2.2" fill={LAV} stroke={PUR} strokeWidth="1.3" />
      </g>
    </Svg>
  );
}

export function IconBook(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M16 8.5C12.5 6 7 5.8 3.5 7.2V24c3.5-1.4 9-1 12.5 1.5Z"
        fill={LAV}
        stroke={PUR}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        className={styles.flip}
        d="M16 8.5c3.5-2.5 9-2.7 12.5-1.3V24c-3.5-1.4-9-1-12.5 1.5Z"
        fill={PINK_L}
        stroke={PUR}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M16 8.5v17" stroke={PUR} strokeWidth="1.4" />
      <path
        className={styles.twinkle}
        d="M24.5 2.5l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8Z"
        fill={PINK}
      />
    </Svg>
  );
}

export function IconChill({ size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className={`${styles.icon} ${styles.bob} ${className ?? ""}`}
    >
      <circle cx="16" cy="16" r="13" fill="#fff0c9" stroke="#f59e0b" strokeWidth="1.8" />
      <path d="M9.5 14.2c1.2-1.5 3.3-1.5 4.5 0M18 14.2c1.2-1.5 3.3-1.5 4.5 0" stroke="#92400e" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M11.5 19.5c2.6 2.4 6.4 2.4 9 0" stroke="#92400e" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <circle cx="8.8" cy="18.4" r="1.8" fill={PINK} opacity="0.35" />
      <circle cx="23.2" cy="18.4" r="1.8" fill={PINK} opacity="0.35" />
    </svg>
  );
}

export function IconHeart({ size = 20, className }: IconProps) {
  const id = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className={`${styles.icon} ${styles.beat} ${className ?? ""}`}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c084fc" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <path
        d="M16 28C6 21 3 14.5 7 9.5c3-3.5 7.500-2.500 9 1 1.500-3.500 6-4.500 9-1 4 5 1 11.500-9 18.500Z"
        fill={`url(#${id})`}
      />
      <path d="M9.5 11.500c1-1.300 2.700-1.500 3.800-.6" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function IconTelegram(props: IconProps) {
  return (
    <Svg {...props}>
      <g className={styles.glide}>
        <path d="M4 15.2 28 5.2 23.6 26.4 16.4 20.8Z" fill={LAV} stroke={PUR} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M28 5.2 12.6 18.4 14 25.2 16.4 20.8Z" fill={PINK_L} stroke={PUR} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M14 25.2 16.4 20.8" stroke={PINK} strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <path d="M3 22.5h4.5M5 26.5h3.2" stroke={PINK} strokeWidth="1.6" strokeLinecap="round" className={styles.twinkle} />
    </Svg>
  );
}

export function IconInstagram(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4.5" y="4.5" width="23" height="23" rx="7.5" fill={PINK_L} stroke={PUR} strokeWidth="1.6" />
      <circle cx="16" cy="16" r="5.8" fill={LAV} stroke={PUR} strokeWidth="1.6" />
      <circle cx="16" cy="16" r="2.3" fill={PINK} className={styles.pulse} />
      <circle cx="22.6" cy="9.4" r="1.5" fill={PUR} className={styles.twinkle} />
    </Svg>
  );
}

export function IconGithub(props: IconProps) {
  return (
    <Svg {...props}>
      <g className={styles.breathe}>
        <circle cx="16" cy="16" r="13.6" fill={LAV} />
        <path
          transform="translate(2.4 2.4) scale(1.7)"
          fill="#3b1d52"
          d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
        />
      </g>
      <circle cx="26.5" cy="5.5" r="1.6" fill={PINK} className={styles.twinkle} />
    </Svg>
  );
}

export function IconMail(props: IconProps) {
  return (
    <Svg {...props}>
      <g className={styles.letter}>
        <rect x="8" y="5" width="16" height="12" rx="2" fill="#fff" stroke={PINK} strokeWidth="1.4" />
        <path d="M11 9h10M11 12.2h6" stroke={PINK_L} strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <rect x="4" y="10" width="24" height="17" rx="3.5" fill={LAV} stroke={PUR} strokeWidth="1.6" />
      <path d="M5 12.5 16 20.5 27 12.5" fill="none" stroke={PINK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={styles.flap} />
    </Svg>
  );
}
