import { useCallback, useState } from "react";

export function useCardOverlay<K extends string>() {
  const [active, setActive] = useState<{ key: K; origin: HTMLElement | null } | null>(null);
  const open = useCallback((key: K, origin: HTMLElement | null) => setActive({ key, origin }), []);
  const close = useCallback(() => setActive(null), []);
  return { activeKey: active?.key ?? null, origin: active?.origin ?? null, open, close };
}
