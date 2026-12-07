"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function GlossaryDisclosure({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      const wrapper = ref.current;
      if (event.key === "Escape" && wrapper?.matches(":hover, :focus-within")) {
        wrapper.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });
        wrapper.dataset.dismissed = "true";
      }
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, []);

  return <span ref={ref} className="relative inline-block"
    onPointerEnter={event => delete event.currentTarget.dataset.dismissed}
    onFocus={event => delete event.currentTarget.dataset.dismissed}>
    {children}
  </span>;
}
