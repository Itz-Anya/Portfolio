import { LOGO_FONT, type Tech } from "./techData";

export default function TechLogo({
  tech,
  size = 32,
  className,
}: {
  tech: Tech;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {tech.logo.map((s, i) => {
        if (s.t === "p") {
          return (
            <path
              key={i}
              d={s.d}
              fill={s.f ?? "none"}
              stroke={s.s}
              strokeWidth={s.sw}
              strokeLinejoin="round"
              strokeLinecap="round"
              opacity={s.o}
              transform={s.r180 ? "rotate(180 16 16)" : undefined}
            />
          );
        }
        if (s.t === "c") {
          return (
            <circle
              key={i}
              cx={s.cx}
              cy={s.cy}
              r={s.r}
              fill={s.f ?? "none"}
              stroke={s.s}
              strokeWidth={s.sw}
              opacity={s.o}
            />
          );
        }
        return (
          <text
            key={i}
            x={s.x}
            y={s.y}
            fontSize={s.size}
            fontWeight={s.w ?? 700}
            fontFamily={LOGO_FONT}
            fill={s.f}
            textAnchor={s.a ?? "start"}
          >
            {s.text}
          </text>
        );
      })}
    </svg>
  );
}
