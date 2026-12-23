import { prefersReducedMotion } from "../overlay/motion";
const KEY = "anya:scroll-to";
export function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el)
        return false;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    return true;
}
export function rememberSection(id) {
    try {
        sessionStorage.setItem(KEY, id);
    }
    catch {
    }
}
export function takeRememberedSection() {
    try {
        const id = sessionStorage.getItem(KEY);
        if (id)
            sessionStorage.removeItem(KEY);
        return id;
    }
    catch {
        return null;
    }
}
