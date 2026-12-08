import { useEffect, useRef } from "react";
import type { KeyboardEvent, RefObject } from "react";

export function useDialogLifecycle(closeRef: RefObject<HTMLElement | null>, returnFocusTo: () => HTMLElement | null) {
  const returnRef = useRef(returnFocusTo);
  useEffect(() => {
    returnRef.current = returnFocusTo;
  });

  useEffect(() => {
    const root = document.documentElement;
    const scrollY = window.scrollY;
    const prevOverflow = document.body.style.overflow;
    const prevPad = document.body.style.paddingRight;
    const prevBehavior = root.style.scrollBehavior;
    const gap = window.innerWidth - root.clientWidth;
    document.body.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    closeRef.current?.focus({ preventScroll: true });

    return () => {

      root.style.scrollBehavior = "auto";
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPad;
      if (Math.abs(window.scrollY - scrollY) > 1) window.scrollTo(0, scrollY);
      returnRef.current()?.focus({ preventScroll: true });
      requestAnimationFrame(() => {
        root.style.scrollBehavior = prevBehavior;
      });
    };
  }, [closeRef]);
}

export function trapTab(container: HTMLElement | null, e: KeyboardEvent) {
  if (e.key !== "Tab") return;
  const nodes = container?.querySelectorAll<HTMLElement>("button, a[href]");
  if (!nodes || nodes.length === 0) return;
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

export const FRESH_MS = 450;

export function useFreshClickGuard() {
  const mountedAt = useRef(0);
  useEffect(() => {
    mountedAt.current = performance.now();
  }, []);
  return () => performance.now() - mountedAt.current < FRESH_MS;
}
