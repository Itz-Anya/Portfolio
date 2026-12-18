export interface Project {
  title: string;
  description: string;
  image?: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Portfolio',
    description: 'My personal portfolio, the place where all these experiments live.',
    image: 'https://raw.githubusercontent.com/Itz-Anya/Portfolio/main/public/file_0000000052788208b9e567bfe68b9efa.jpg',
    tags: ['TypeScript', 'UI'],
    liveUrl: 'https://itz-anya.vercel.app/',
    repoUrl: 'https://github.com/Itz-Anya/Portfolio',
  },
  {
    title: 'Sylveon Music',
    description:
      'A real-time synchronized music listening bot for Telegram groups. Users can play, queue, search, and listen to songs together in sync, powered by a modern web player and Telegram bot integration.',
    image: 'https://sylveon-music.vercel.app/favicon.jpg',
    tags: ['TypeScript', 'Supabase'],
    liveUrl: 'https://t.me/SylveonMusicBot',
  },
  {
    title: 'Weather App',
    description: 'A modern weather platform with accurate, real-time forecasts and a smooth, elegant interface.',
    image: 'https://raw.githubusercontent.com/Itz-Anya/Weather-App/main/public/file_0000000051a882089c60b2276f48972c.jpg',
    tags: ['TypeScript', 'API', 'UI'],
    liveUrl: 'https://weather-web-anya.vercel.app/',
    repoUrl: 'https://github.com/Itz-Anya/Weather-App',
    featured: true,
  },
  {
    title: 'Anime Hub',
    description: 'Browse trending, seasonal and top-rated anime, search the catalog and keep a local watchlist.',
    image: 'https://i.ibb.co/WWvvNJgn/file-000000006b8c720795fe698bc77ac214.png',
    tags: ['React', 'TypeScript'],
    liveUrl: 'https://anya-anime-hub.vercel.app',
    repoUrl: 'https://github.com/Itz-Anya/Anime-Hub',
    featured: true,
  },
  {
    title: 'Manga Hub',
    description: 'A modern manga reader for discovering and reading your favourite manga.',
    image: 'https://raw.githubusercontent.com/Itz-Anya/Manga-Hub/main/public/pr.jpg',
    tags: ['TypeScript', 'Reader'],
    liveUrl: 'https://anya-manga-hub.vercel.app/',
    repoUrl: 'https://github.com/Itz-Anya/Manga-Hub',
  },
  {
    title: 'Space Atlas',
    description: 'A free, open-source atlas of the observable universe, built entirely on the web.',
    image: 'https://raw.githubusercontent.com/Itz-Anya/Space-Atlas/main/static/assets/og-preview.png',
    tags: ['Svelte', 'Data Viz'],
    liveUrl: 'https://spaceatlas.vercel.app/',
    repoUrl: 'https://github.com/Itz-Anya/Space-Atlas',
    featured: true,
  },
  {
    title: 'Anya File Hosting Web',
    description:
      'A fast, minimal file and image hosting service built on Next.js, Cloudflare D1, and a clean short-link API.',
    image: 'https://anya-file-host.vercel.app/1793191828689.jpg',
    tags: ['TypeScript', 'API', 'Cloudflare'],
    liveUrl: 'https://anya-file-host.vercel.app/',
  },
  {
    title: 'Anya Music Web',
    description:
      'Premium themed music streaming web app built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, Zustand, and TanStack Query. Powered by the Saavnx API.',
    image: 'https://anya-file-host.vercel.app/1793198425469.jpg',
    tags: ['TypeScript', 'SaavnxApi'],
    liveUrl: 'https://anya-music-web.vercel.app/',
  },
  {
    title: 'SaavnxApi',
    description: 'Unofficial JioSaavn REST API. Node.js and Express on the backend, Vite and React on the frontend, bundled for Vercel serverless.',
    image: 'https://raw.githubusercontent.com/Itz-Anya/Saavn-Api/main/public/images/m.png',
    tags: ['TypeScript', 'Next.js'],
    liveUrl: 'https://saavnx.vercel.app/',
    repoUrl: 'https://github.com/Itz-Anya/Saavn-Api',
  },
  {
    title: 'Color Pallet',
    description: 'A fast, open-source color toolkit for developers and designers. Explore colors, build palettes and gradients, convert formats and check contrast. Runs entirely in your browser.',
    image: 'https://files.catbox.moe/66547c.png',
    tags: ['React', 'Tailwindcss', 'Lucide icons'],
    liveUrl: 'https://devcolors.vercel.app/',
    repoUrl: 'https://github.com/Itz-Murali/Color-Pallet',
  },
  {
    title: 'Social Downloader',
    description:
      'A single-page React app built around one idea: one field should be enough. Drop in a YouTube link, an Instagram reel, a Pinterest pin, or just plain search words, and the app detects the platform automatically and resolves the original file: video, audio, or image, with no account, no queue, and no watermark tax.',
    image: 'https://files.catbox.moe/tt4on4.png',
    tags: ['React', 'Vercel', 'Anya Apis'],
    liveUrl: 'https://social-fetch.vercel.app/',
    repoUrl: 'https://github.com/Itz-Murali/Social-Downloader-Web',
  },
  {
    title: 'Code Quote',
    description:
      'Renders a random programming quote as a self-contained SVG card on every request. Drop one image tag into your README and it just works: no JavaScript, no database, no account.',
    image: 'https://raw.githubusercontent.com/Itz-Anya/Code-Quote/main/public/og-image.jpg',
    tags: ['JavaScript', 'Vercel'],
    liveUrl: 'https://codequote.vercel.app/',
    repoUrl: 'https://github.com/Itz-Anya/Code-Quote',
  },
  {
    title: 'Github Stats',
    description: 'GitHub Stats is an open-source SVG card API you can embed anywhere GitHub READMEs, personal sites, portfolios, and more. It fetches live data from the GitHub API, renders it into a beautiful card, and returns a pure SVG you can drop into any Markdown image tag.',
    image: 'https://raw.githubusercontent.com/Itz-Anya/Github-Stats/main/public/file_000000003b20820899cd1557953562e9.jpg',
    tags: ['TypeScript', 'Vercel', 'Github Api'],
    liveUrl: 'https://anya-github-stats.vercel.app/',
    repoUrl: 'https://github.com/Itz-Anya/Github-Stats',
  },
  {
    title: 'Image Size Reducer Web',
    description: 'Image Size Reducer is a free, open-source image compression tool built to make image optimization simple, fast, and accessible. It allows users to reduce image file sizes directly in their browsers while maintaining control over quality and output settings.',
    image: 'https://raw.githubusercontent.com/Itz-Anya/Image-Size-Reducer/main/static/preview.png',
    tags: ['TypeScript', 'Vercel', 'SvelteKit'],
    liveUrl: 'https://img-size-reducer.vercel.app/',
    repoUrl: 'https://github.com/Itz-Anya/Image-Size-Reducer',
  },
  {
    title: 'Social Downloader Web',
    description: 'Social Downloader is a single-page React app built around one idea: one field should be enough. Drop in a YouTube link, an Instagram reel, a Pinterest pin, or just plain search words',
    image: 'https://i.ibb.co/x8dQdckK/IMG-20261105-203609-902.jpg',
    tags: ['TypeScript', 'Vercel', 'Anya Apis'],
    liveUrl: 'https://social-fetch.vercel.app/',
    repoUrl: 'https://github.com/Itz-Murali/Social-Downloader-Web',
  },
    {
    title: 'Void Type Game',
    description: 'Void Type is A fast, cinematic 3D space-combat typing game. Every asteroid, enemy ship and supply crate carries a word. Type it and your ship fires. Faster, cleaner typing clears more of the sky',
    image: 'https://i.ibb.co/cKYSXxtT/IMG-20261108-120005-467.jpg',
    tags: ['Vue', 'Vercel', 'Three js'],
    liveUrl: 'https://void-type.vercel.app',
    repoUrl: 'https://github.com/Itz-Murali/Void-Type',
  },
  {
    title: 'Nebulon Game',
    description: 'Nebulon is a space-flight game with no backend and no account. You pilot a ship through an endless field of asteroids, wrecks, comets and energy anomalies, collect energy to build your score, and push the hyperdrive when you need distance. One hit ends a run, so the game rewards reading the field early and moving smoothly.',
    image: 'https://raw.githubusercontent.com/Itz-Murali/Nebulon/main/public/brand/og-image.jpg',
    tags: ['TypeScript', 'Vercel', 'Three js'],
    liveUrl: 'https://nebulon-frontier.vercel.app/',
    repoUrl: 'https://github.com/Itz-Murali/Nebulon',
  },
  {
    title: 'Aevora Mail',
    description: 'Aevora Mail is a temporary email provider website.. ',
    image: 'https://aevora-mail.vercel.app/og-image.jpg',
    tags: ['TypeScript', 'Vercel', 'Vite'],
    liveUrl: 'https://aevora-mail.vercel.app/',
  },
];

