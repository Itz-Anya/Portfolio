const simple = (slug: string) => `https://cdn.simpleicons.org/${slug}`;
const mailLogo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#ea4335" stroke-width="2" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 7 9-7"/></svg>',
)}`;

export type Contact = {
  id: string;
  label: string;
  handle: string;
  href: string;

  logo: string;

  note: string;
  cta: string;
  color: string;
  icon: "telegram" | "instagram" | "github" | "mail";
  external: boolean;
};

export const CONTACTS: Contact[] = [
  {
    id: "telegram",
    label: "Telegram",
    handle: "@SylveonLab",
    href: "https://t.me/SylveonLab",
    logo: simple("telegram"),
    note: "Say hi or send me a message.",
    cta: "Open Telegram",
    color: "#2aa5e8",
    icon: "telegram",
    external: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "itz.anya.meow",
    href: "https://www.instagram.com/itz.anya.meow",
    logo: simple("instagram"),
    note: "Follow along and say hello.",
    cta: "Open Instagram",
    color: "#e1306c",
    icon: "instagram",
    external: true,
  },
  {
    id: "github",
    label: "GitHub",
    handle: "Itz-Anya",
    href: "https://github.com/Itz-Anya",
    logo: simple("github"),
    note: "Browse my code and everything I have built.",
    cta: "Open GitHub",
    color: "#6d3a9c",
    icon: "github",
    external: true,
  },
  {
    id: "email",
    label: "Email",
    handle: "Itz-Anya@outlook.com",
    href: "mailto:Itz-Anya@outlook.com",
    logo: mailLogo,
    note: "Prefer email? Write to me anytime.",
    cta: "Write an email",
    color: "#f59e0b",
    icon: "mail",
    external: false,
  },
];

export const LOCATION = {
  label: "Bengaluru, Karnataka, India",

  short: "Bengaluru",
  lat: 12.9716,
  lon: 77.5946,
};
