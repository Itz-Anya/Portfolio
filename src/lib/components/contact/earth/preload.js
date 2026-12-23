import { TEXTURE_URLS } from "./config";
export function warmEarth() {
    for (const url of [TEXTURE_URLS.day, TEXTURE_URLS.night]) {
        const image = new Image();
        image.crossOrigin = "anonymous";
        image.decoding = "async";
        image.src = url;
    }
    void import("./mountEarth");
}
