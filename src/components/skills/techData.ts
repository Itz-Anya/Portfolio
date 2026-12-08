

export type Shape =
  | { t: "p"; d: string; f?: string; s?: string; sw?: number; o?: number; r180?: boolean }
  | { t: "c"; cx: number; cy: number; r: number; f?: string; s?: string; sw?: number; o?: number }
  | {
      t: "x";
      x: number;
      y: number;
      text: string;
      size: number;
      f: string;
      w?: number;
      a?: "start" | "middle" | "end";
      o?: number;
    };

export type Tech = {
  id: string;
  name: string;
  kind: string;
  year: number;
  tagline: string;
  about: string;
  tags: string[];

  accent: string;

  tint: string;
  url: string;
  ring: 0 | 1 | 2;
  note?: string;
  logo: Shape[];
};

export const LOGO_FONT = '"Arial Black", "Helvetica Neue", Arial, sans-serif';

function gearPath(cx: number, cy: number, ro: number, ri: number, teeth: number): string {
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const seq: [number, number][] = [
      [a - step * 0.26, ri],
      [a - step * 0.14, ro],
      [a + step * 0.14, ro],
      [a + step * 0.26, ri],
    ];
    for (const [ang, r] of seq) {
      pts.push(`${(cx + Math.cos(ang) * r).toFixed(2)} ${(cy + Math.sin(ang) * r).toFixed(2)}`);
    }
  }
  return `M${pts.join("L")}Z`;
}

export const TECH: Tech[] = [

  {
    id: "html",
    name: "HTML",
    kind: "Markup",
    year: 1993,
    tagline: "The skeleton of every web page.",
    about:
      "HyperText Markup Language gives content its structure and meaning: headings, links, forms and media. Good semantics also make sites accessible and easier for search engines to understand.",
    tags: ["Structure", "Semantics", "Accessibility"],
    accent: "#E44D26",
    tint: "#ffe9e0",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    ring: 0,
    logo: [
      { t: "p", d: "M4 3h24l-2.2 24L16 30 6.2 27Z", f: "#E44D26" },
      { t: "p", d: "M16 5.2v22.6l8.2-2.3 1.9-20.3Z", f: "#F16529" },
      { t: "x", x: 16, y: 21.5, text: "5", size: 14, f: "#ffffff", w: 800, a: "middle" },
    ],
  },
  {
    id: "css",
    name: "CSS",
    kind: "Style",
    year: 1996,
    tagline: "Turns structure into something beautiful.",
    about:
      "Cascading Style Sheets control layout, colour, typography and motion. Modern CSS brings grid, flexbox, custom properties and animations without needing extra libraries.",
    tags: ["Layout", "Animation", "Responsive"],
    accent: "#1572B6",
    tint: "#e1f1fc",
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    ring: 0,
    logo: [
      { t: "p", d: "M4 3h24l-2.2 24L16 30 6.2 27Z", f: "#1572B6" },
      { t: "p", d: "M16 5.2v22.6l8.2-2.3 1.9-20.3Z", f: "#33A9DC" },
      { t: "x", x: 16, y: 21.5, text: "3", size: 14, f: "#ffffff", w: 800, a: "middle" },
    ],
  },
  {
    id: "javascript",
    name: "JavaScript",
    kind: "Language",
    year: 1995,
    tagline: "The language of the browser.",
    about:
      "JavaScript makes pages interactive and now runs almost everywhere, from browsers to servers. It powers most of the behaviour of the modern web.",
    tags: ["Interactivity", "Async", "Runs everywhere"],
    accent: "#F7DF1E",
    tint: "#fff8cc",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    ring: 0,
    logo: [
      { t: "p", d: "M3 3h26v26H3Z", f: "#F7DF1E" },
      { t: "x", x: 27, y: 26.5, text: "JS", size: 12.5, f: "#1a1a1a", w: 800, a: "end" },
    ],
  },
  {
    id: "typescript",
    name: "TypeScript",
    kind: "Language",
    year: 2012,
    tagline: "JavaScript with a safety net.",
    about:
      "TypeScript adds static types on top of JavaScript so mistakes show up while you write code. It compiles to plain JavaScript and scales well in larger projects.",
    tags: ["Types", "Tooling", "Safer refactors"],
    accent: "#3178C6",
    tint: "#e3edfb",
    url: "https://www.typescriptlang.org",
    ring: 0,
    logo: [
      { t: "p", d: "M3 3h26v26H3Z", f: "#3178C6" },
      { t: "x", x: 27, y: 26.5, text: "TS", size: 12.5, f: "#ffffff", w: 800, a: "end" },
    ],
  },

  {
    id: "python",
    name: "Python",
    kind: "Language",
    year: 1991,
    tagline: "Readable, friendly, endlessly useful.",
    about:
      "Python favours clear, readable code and has a huge library ecosystem. It is popular for scripting, automation, bots, data work and AI.",
    tags: ["Scripting", "Bots", "Data & AI"],
    accent: "#3776AB",
    tint: "#e5eefa",
    url: "https://www.python.org",
    ring: 1,
    logo: [
      {
        t: "p",
        d: "M16 4c-5 0-5.5 2-5.5 3.5V10h6v1H7.5C5 11 4 13.5 4 16s1.2 5 3.5 5H10v-3.5c0-2 1.6-3.5 3.5-3.5h6c1.7 0 3-1.3 3-3V7.5C22.5 5 20.5 4 16 4Z",
        f: "#3776AB",
      },
      { t: "c", cx: 13, cy: 7.2, r: 1, f: "#ffffff" },
      {
        t: "p",
        r180: true,
        d: "M16 4c-5 0-5.5 2-5.5 3.5V10h6v1H7.5C5 11 4 13.5 4 16s1.2 5 3.5 5H10v-3.5c0-2 1.6-3.5 3.5-3.5h6c1.7 0 3-1.3 3-3V7.5C22.5 5 20.5 4 16 4Z",
        f: "#FFD43B",
      },
      { t: "c", cx: 19, cy: 24.8, r: 1, f: "#ffffff" },
    ],
  },
  {
    id: "ruby",
    name: "Ruby",
    kind: "Language",
    year: 1995,
    tagline: "Made to make programmers happy.",
    about:
      "Ruby is an expressive, object-oriented language with an elegant syntax. It is best known for powering the Rails web framework.",
    tags: ["Expressive", "Rails", "Scripting"],
    accent: "#CC342D",
    tint: "#ffe4e2",
    url: "https://www.ruby-lang.org",
    ring: 1,
    logo: [
      { t: "p", d: "M9 4h14l6 7H3Z", f: "#E0473F" },
      { t: "p", d: "M3 11h26L16 28Z", f: "#A8231F" },
      { t: "p", d: "M11.5 11 16 28l4.5-17M9 4l2.5 7M23 4l-2.5 7", f: "none", s: "#ffffff", sw: 0.9, o: 0.55 },
    ],
  },
  {
    id: "rust",
    name: "Rust",
    kind: "Language",
    year: 2015,
    tagline: "Fast and memory-safe, with no garbage collector.",
    about:
      "Rust gives low-level control and great performance while its ownership model prevents whole classes of bugs. It is used for systems software, tooling and WebAssembly.",
    tags: ["Performance", "Memory safety", "WebAssembly"],
    accent: "#CE422B",
    tint: "#ffe8df",
    url: "https://www.rust-lang.org",
    ring: 1,
    logo: [
      { t: "p", d: gearPath(16, 16, 14, 11.2, 12), f: "#CE422B" },
      { t: "c", cx: 16, cy: 16, r: 7.6, f: "none", s: "#ffffff", sw: 1.3 },
      { t: "x", x: 16, y: 19.6, text: "R", size: 10.5, f: "#ffffff", w: 800, a: "middle" },
    ],
  },
  {
    id: "nodejs",
    name: "Node.js",
    kind: "Runtime",
    year: 2009,
    tagline: "JavaScript outside the browser.",
    about:
      "Node.js runs JavaScript on the server using Chrome's V8 engine. Its event-driven design suits APIs, bots and command-line tools.",
    tags: ["Servers", "APIs", "CLI tools"],
    accent: "#5FA04E",
    tint: "#e6f4e2",
    url: "https://nodejs.org",
    ring: 1,
    logo: [
      { t: "p", d: "M16 2.5 27.5 9v14L16 29.5 4.5 23V9Z", f: "#5FA04E" },
      { t: "p", d: "M16 2.5 27.5 9v14L16 29.5Z", f: "#3f7d34", o: 0.45 },
      { t: "x", x: 16, y: 20.5, text: "N", size: 13, f: "#ffffff", w: 800, a: "middle" },
    ],
  },
  {
    id: "nextjs",
    name: "Next.js",
    kind: "Framework",
    year: 2016,
    tagline: "The React framework for the web.",
    about:
      "Next.js adds routing, server rendering, data fetching and optimisations on top of React. It powers many production sites, including this one.",
    tags: ["React", "Server rendering", "App Router"],
    accent: "#111111",
    tint: "#ececf3",
    url: "https://nextjs.org",
    ring: 1,
    logo: [
      { t: "c", cx: 16, cy: 16, r: 13.5, f: "#111111" },
      { t: "p", d: "M11.2 22V10h1.9l7.7 10.2V10h1.8v12h-1.6L13 11.8V22Z", f: "#ffffff" },
    ],
  },

  {
    id: "vercel",
    name: "Vercel",
    kind: "Platform",
    year: 2015,
    tagline: "Deploy the front end in seconds.",
    about:
      "Vercel is a cloud platform for hosting web apps with instant deploys, preview URLs and a global edge network. It is built by the creators of Next.js.",
    tags: ["Hosting", "Preview URLs", "Edge network"],
    accent: "#111111",
    tint: "#ececf3",
    url: "https://vercel.com",
    ring: 2,
    logo: [{ t: "p", d: "M16 5.5 29 27H3Z", f: "#111111" }],
  },
  {
    id: "npm",
    name: "npm",
    kind: "Tooling",
    year: 2010,
    tagline: "The world's JavaScript package registry.",
    about:
      "npm is the default package manager for Node.js and hosts a vast registry of open-source packages. It also runs project scripts and manages versions.",
    tags: ["Packages", "Scripts", "Open source"],
    accent: "#CB3837",
    tint: "#ffe3e3",
    url: "https://www.npmjs.com",
    ring: 2,
    logo: [
      { t: "p", d: "M3 9h26v13H17v3h-5.500v-3H3Z", f: "#CB3837" },
      { t: "x", x: 16, y: 19, text: "npm", size: 8.5, f: "#ffffff", w: 800, a: "middle" },
    ],
  },
  {
    id: "mongodb",
    name: "MongoDB",
    kind: "Database",
    year: 2009,
    tagline: "Flexible, document-based data.",
    about:
      "MongoDB stores data as JSON-like documents instead of rigid tables, which makes it easy to evolve the shape of your data. It pairs naturally with Node.js apps.",
    tags: ["NoSQL", "Documents", "Flexible schema"],
    accent: "#47A248",
    tint: "#e4f5e4",
    url: "https://www.mongodb.com",
    ring: 2,
    logo: [
      {
        t: "p",
        d: "M16 2C16.9 5.5 22 8.8 22 15.5C22 20.3 19 23.8 17 26L16.6 30H15.4L15 26C13 23.8 10 20.3 10 15.5C10 8.8 15.1 5.5 16 2Z",
        f: "#47A248",
      },
      { t: "p", d: "M16 2C16.9 5.5 22 8.8 22 15.5C22 20.3 19 23.8 17 26L16.6 30H16Z", f: "#2f7d32" },
    ],
  },
  {
    id: "supabase",
    name: "Supabase",
    kind: "Backend / Database",
    year: 2020,
    tagline: "The open-source Firebase alternative.",
    about:
      "Supabase wraps a Postgres database with auth, storage, realtime and instant APIs. It lets you ship a backend quickly while staying on open standards.",
    tags: ["Postgres", "Auth", "Realtime"],
    accent: "#3ECF8E",
    tint: "#dcf8ec",
    url: "https://supabase.com",
    ring: 2,
    logo: [
      { t: "p", d: "M18 2 5 18.5h9.5L14 30 27 13.2h-9.6Z", f: "#3ECF8E" },
      { t: "p", d: "M17.4 13.2H27L14 30Z", f: "#249361", o: 0.6 },
    ],
  },
  {
    id: "git",
    name: "Git",
    kind: "Tooling",
    year: 2005,
    tagline: "Version control for every change.",
    about:
      "Git tracks every change to your code so you can branch, experiment and collaborate safely. It is the foundation of open-source workflows.",
    tags: ["Branching", "History", "Collaboration"],
    accent: "#F05032",
    tint: "#ffe6df",
    url: "https://git-scm.com",
    ring: 2,
    logo: [
      { t: "p", d: "M16 2.5 29.5 16 16 29.5 2.5 16Z", f: "#F05032" },
      { t: "p", d: "M16 11v10M16 15c0 1.8 1.2 2.2 3 1.8", f: "none", s: "#ffffff", sw: 1.8 },
      { t: "c", cx: 16, cy: 10, r: 2.1, f: "#ffffff" },
      { t: "c", cx: 16, cy: 22, r: 2.1, f: "#ffffff" },
      { t: "c", cx: 20.6, cy: 16.4, r: 2.1, f: "#ffffff" },
    ],
  },
];

export const RING_NAMES = ["Inner orbit", "Middle orbit", "Outer orbit"] as const;

export function getTech(id: string): Tech | undefined {
  return TECH.find((t) => t.id === id);
}
