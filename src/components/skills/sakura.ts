

const PETAL =
  "M100 102C77 86 68 52 82 28C88 19 95 22 100 32C105 22 112 19 118 28C132 52 123 86 100 102Z";

const petals = [0, 72, 144, 216, 288]
  .map(
    (r) => `
  <g transform="rotate(${r} 100 100)">
    <path d="${PETAL}" fill="url(#skPetal)" stroke="#f08ab8" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M100 98C99 78 99 58 100 40" stroke="#f08ab8" stroke-width="1" stroke-linecap="round" fill="none" opacity="0.55"/>
    <path d="M100 96C90 80 86 62 88 44M100 96C110 80 114 62 112 44" stroke="#f6a6c9" stroke-width="0.8" stroke-linecap="round" fill="none" opacity="0.5"/>
  </g>`,
  )
  .join("");

const stamens = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2 + 0.2;
  const len = 20 + (i % 3) * 5;
  const x = 100 + Math.cos(a) * len;
  const y = 100 + Math.sin(a) * len;
  return `<line x1="100" y1="100" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#e0567f" stroke-width="1.3" stroke-linecap="round"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="#ffc34d" stroke="#e0567f" stroke-width="0.8"/>`;
}).join("");

export const SAKURA_INNER = `
<defs>
  <radialGradient id="skPetal" cx="50%" cy="85%" r="95%">
    <stop offset="0" stop-color="#ff9fc4"/>
    <stop offset="0.55" stop-color="#ffd3e5"/>
    <stop offset="1" stop-color="#fff6fa"/>
  </radialGradient>
  <radialGradient id="skCore" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#ff5c93"/>
    <stop offset="1" stop-color="#ff9fc4" stop-opacity="0"/>
  </radialGradient>
</defs>
${petals}
<circle cx="100" cy="100" r="17" fill="url(#skCore)"/>
${stamens}
<circle cx="100" cy="100" r="4.5" fill="#e0567f"/>`;
