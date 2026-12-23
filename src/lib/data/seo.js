export const SITE_URL = "https://itz-anya.vercel.app";
export const SITE_NAME = "Anya Dream World";
export const SITE_TITLE = "Anya Dream World";
export const SITE_DESCRIPTION = "Anya Dream World is the portfolio of Ananya (Anya), a student web developer from Karnataka, India. Explore her TypeScript, Next.js, Node.js and React projects, skills and open source work.";
export const AUTHOR = "Anya (Ananya)";
export const KEYWORDS = [
    "Anya",
    "Ananya",
    "Itz-Anya",
    "Anya Dream World",
    "Anya portfolio",
    "Ananya portfolio",
    "web developer portfolio",
    "student developer",
    "TypeScript developer",
    "Next.js developer",
    "Node.js developer",
    "React developer",
    "backend developer",
    "full stack student",
    "open source",
    "developer from India",
    "Karnataka developer",
    "Bengaluru developer",
    "anime",
    "manga",
];
export const PREVIEW = {
    url: `${SITE_URL}/preview.jpg`,
    secureUrl: `${SITE_URL}/preview.jpg`,
    type: "image/jpeg",
    width: 1200,
    height: 630,
    alt: "Anya typing on her laptop under a purple moonlit sky",
};
export function pageMetadata(path, title, description) {
    const url = new URL(path, SITE_URL).toString();
    return {
        title: { absolute: title },
        description,
        alternates: { canonical: url, languages: { "en-US": url, "en-IN": url, "x-default": url } },
        openGraph: {
            type: "website",
            locale: "en_US",
            alternateLocale: ["en_IN"],
            url,
            siteName: SITE_NAME,
            title,
            description,
            images: [PREVIEW],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [{ url: PREVIEW.url, alt: PREVIEW.alt }],
        },
    };
}
/** Serialises JSON-LD safely for use inside a <script> tag. */
export const jsonLd = (data) => JSON.stringify(data).replace(/</g, "\\u003c");
