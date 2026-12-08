
export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const fromOrigin = (origin: HTMLElement | null, box: DOMRect) => {
  if (!origin) return "translateY(24px) scale(0.92)";
  const t = origin.getBoundingClientRect();
  const dx = t.left + t.width / 2 - (box.left + box.width / 2);
  const dy = t.top + t.height / 2 - (box.top + box.height / 2);
  const s = Math.max(0.12, Math.min(0.6, t.width / box.width));
  return `translate(${dx}px, ${dy}px) scale(${s}) rotate(-5deg)`;
};

export function growFrom(dialog: HTMLElement, origin: HTMLElement | null) {
  if (prefersReducedMotion()) return;
  const box = dialog.getBoundingClientRect();
  dialog.animate(
    [
      { transform: fromOrigin(origin, box), opacity: 0 },
      { opacity: 1, offset: 0.3 },
      { transform: "none", opacity: 1 },
    ],
    { duration: 640, easing: "cubic-bezier(0.2, 1.05, 0.3, 1)" },
  );
}

export function shrinkTo(dialog: HTMLElement, origin: HTMLElement | null, onDone: () => void) {
  if (prefersReducedMotion()) {
    onDone();
    return;
  }
  const box = dialog.getBoundingClientRect();
  const animation = dialog.animate(
    [
      { transform: "none", opacity: 1 },
      { opacity: 0, offset: 0.85 },
      { transform: fromOrigin(origin, box), opacity: 0 },
    ],
    { duration: 380, easing: "cubic-bezier(0.5, 0, 0.75, 0.2)", fill: "forwards" },
  );
  animation.onfinish = onDone;
  animation.oncancel = onDone;
}
