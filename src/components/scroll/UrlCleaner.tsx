"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { scrollToSection, takeRememberedSection } from "./sectionNav";

export default function UrlCleaner() {
  const pathname = usePathname();

  useEffect(() => {
    const clean = () => {
      if (window.location.hash) window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    };
    clean();
    window.addEventListener("hashchange", clean);

    let timer = 0;
    if (pathname === "/") {
      const id = takeRememberedSection();
      if (id) timer = window.setTimeout(() => scrollToSection(id), 160);
    }

    return () => {
      window.removeEventListener("hashchange", clean);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
