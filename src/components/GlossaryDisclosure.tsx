"use client";

import { controlStates } from "@/lib/interaction-states";
import { useEffect, useRef, type ReactNode } from "react";

export function GlossaryDisclosure({ children, disabled = false }: { children: ReactNode; disabled?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      const wrapper = ref.current;
      if (!disabled && event.key === "Escape" && wrapper?.matches(":hover, :focus-within")) {
        wrapper.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });
        wrapper.dataset.dismissed = "true";
      }
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [disabled]);

  if (!children) return <span data-glossary-disclosure-empty>Glossary entry unavailable.</span>;
  return <span data-glossary-disclosure inert={disabled} ref={ref} className="relative inline-block"
    onPointerEnter={event => delete event.currentTarget.dataset.dismissed}
    onFocus={event => delete event.currentTarget.dataset.dismissed}>
    {children}
  </span>;
}

GlossaryDisclosure.states = { ...controlStates("[data-glossary-disclosure] a", "[data-glossary-disclosure-empty]"), disabled: "[data-glossary-disclosure][inert]" };
