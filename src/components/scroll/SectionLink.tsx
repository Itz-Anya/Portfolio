"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { rememberSection, scrollToSection } from "./sectionNav";

export default function SectionLink({
  section,
  className,
  children,
}: {
  section: string;
  className?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (pathname === "/") {
          e.preventDefault();
          scrollToSection(section);
        } else {
          rememberSection(section);
        }
      }}
    >
      {children}
    </Link>
  );
}
