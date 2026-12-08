import type { Metadata, Viewport } from "next";
import { Fira_Code, Lugrasimo, Nunito, Poppins, Satisfy } from "next/font/google";
import Footer from "@/components/Footer";
import BackToTop from "@/components/scroll/BackToTop";
import ScrollProgress from "@/components/scroll/ScrollProgress";
import UrlCleaner from "@/components/scroll/UrlCleaner";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { CONTACTS } from "@/components/contact/contactData";
import { AUTHOR, KEYWORDS, PREVIEW, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL, jsonLd, pageMetadata } from "@/data/seo";
import "./globals.css";

const aboutHeading = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["italic"],
  variable: "--font-about-heading",
  display: "swap",
});

const aboutBody = Nunito({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-about-body",
  display: "swap",
});

const hand = Satisfy({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hand",
  display: "swap",
});

const title = Lugrasimo({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-title",
  display: "swap",
});

const display = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const code = Fira_Code({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-code",
  display: "swap",
});

export const metadata: Metadata = {
  ...pageMetadata("/", SITE_TITLE, SITE_DESCRIPTION),
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [{ name: AUTHOR, url: SITE_URL }],
  creator: AUTHOR,
  publisher: AUTHOR,
  generator: "Next.js",
  category: "technology",
  referrer: "origin-when-cross-origin",
  keywords: KEYWORDS,
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: {
      ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
        : {}),
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { email: false, address: false, telephone: false },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: { capable: true, title: SITE_NAME, statusBarStyle: "default" },
  other: {
    "mobile-web-app-capable": "yes",
    "msapplication-TileColor": "#5aa7f5",
    "msapplication-TileImage": "/icon-192.png",
    "geo.region": "IN-KA",
    "geo.placename": "Bengaluru",
    "geo.position": "12.9716;77.5946",
    ICBM: "12.9716, 77.5946",
    language: "English",
    rating: "general",
    "format-detection": "telephone=no",
  },
};

const NAV = [
  { name: "About", url: `${SITE_URL}/#about` },
  { name: "Skills", url: `${SITE_URL}/#skills` },
  { name: "Projects", url: `${SITE_URL}/projects` },
  { name: "Contact", url: `${SITE_URL}/#contact` },
];

const JSON_LD = jsonLd({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Ananya",
      alternateName: ["Anya", "Itz-Anya"],
      url: SITE_URL,
      image: { "@type": "ImageObject", url: `${SITE_URL}/images/logo.webp`, width: 512, height: 512 },
      jobTitle: "Web Developer",
      description: SITE_DESCRIPTION,
      homeLocation: {
        "@type": "Place",
        name: "Karnataka, India",
        address: { "@type": "PostalAddress", addressRegion: "Karnataka", addressCountry: "IN" },
      },
      nationality: { "@type": "Country", name: "India" },
      knowsLanguage: "en",
      knowsAbout: ["TypeScript", "JavaScript", "Next.js", "Node.js", "React", "Backend development", "Web development", "Open source"],
      sameAs: CONTACTS.filter((c) => c.external).map((c) => c.href),
      mainEntityOfPage: { "@id": `${SITE_URL}/#profile` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: ["Anya Portfolio", "Itz-Anya"],
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
      primaryImageOfPage: { "@type": "ImageObject", url: PREVIEW.url, width: PREVIEW.width, height: PREVIEW.height },
      breadcrumb: { "@id": `${SITE_URL}/#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/#breadcrumb`,
      itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }],
    },
    ...NAV.map((item) => ({
      "@type": "SiteNavigationElement",
      "@id": `${item.url}#nav`,
      name: item.name,
      url: item.url,
    })),
  ],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5aa7f5",
  colorScheme: "light dark",
};

const THEME_INIT = `(function(){var t="day";try{var s=localStorage.getItem("anya-theme");if(s==="night"||s==="day")t=s}catch(e){}document.documentElement.setAttribute("data-theme",t)})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${title.variable} ${display.variable} ${code.variable} ${aboutHeading.variable} ${aboutBody.variable} ${hand.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://random-images-anya.vercel.app" />
        <link rel="dns-prefetch" href="https://cdn.simpleicons.org" />
        <link rel="dns-prefetch" href="https://raw.githubusercontent.com" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}[data-tw=rest]{visibility:visible!important}"}</style>
        </noscript>
      </head>
      <body>
        <ThemeToggle />
        <ScrollProgress />
        <UrlCleaner />
        {children}
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
