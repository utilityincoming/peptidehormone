"use client";

import { useEffect, useRef } from "react";
import { track } from "@vercel/analytics";

export function AskResearch({ topic, question, source, variant = "link", className = "" }: {
  topic?: string; question?: string; variant?: "link" | "button"; className?: string; source: "profile" | "comparison" | "essay" | "home" | "status" | "family" | "receptor" | "primer" | "404" | "tool";
}) {
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        observer.disconnect();
        track("agent_prompt_shown", { source });
      }
    });
    if (link.current) observer.observe(link.current);
    return () => observer.disconnect();
  }, [source]);
  const look = variant === "button"
    ? "inline-flex min-h-11 items-center rounded bg-accent px-4 text-sm font-medium text-surface transition-colors hover:bg-accent/90"
    : "mt-4 inline-block py-2 text-sm font-medium text-accent underline underline-offset-4";
  return <a ref={link} className={`${look} ${className}`}
    href={question ? "/research?draft=" + encodeURIComponent(question) : "/research"}>Ask the agent{topic ? " about " + topic : ""} →</a>;
}
