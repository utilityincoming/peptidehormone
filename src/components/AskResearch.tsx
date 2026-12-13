"use client";

import { useEffect, useRef } from "react";
import { track } from "@vercel/analytics";

export function AskResearch({ topic, question, source }: {
  topic: string; question: string; source: "profile" | "comparison" | "essay";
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
  return <a ref={link} className="mt-4 inline-block py-2 text-sm font-medium text-accent underline underline-offset-4"
    href={"/research?draft=" + encodeURIComponent(question)}>Ask the Research agent about {topic} →</a>;
}
