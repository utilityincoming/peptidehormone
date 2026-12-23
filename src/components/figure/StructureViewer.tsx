"use client";

import Image from "next/image";
import { type ReactNode, useRef, useState } from "react";
import { controlStates } from "@/lib/interaction-states";
import { FigureSwitcher } from "./FigureSwitcher";
import styles from "./structure.module.css";

type View = { title?: string; label: string; alt: string; image: string; description: string };

/** Only mount the selected high-resolution plate after opening. The trigger
 * remains a direct link to the full image without JavaScript. */
export function StructureViewer({ title, views, children, label = "Enlarge structure" }: {
  title: string;
  views: [View, ...View[]];
  children?: ReactNode;
  label?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, select] = useState<number | null>(null);
  const selected = index === null ? null : views[index];

  return (
    <>
      <a href={views[0].image} className={children ? styles.thumbnail : styles.expand} aria-label={label} title={label}
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
          event.preventDefault();
          select(0);
          dialog.current.showModal();
        }}>
        {children}
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5" />
        </svg>
      </a>
      <dialog data-structure-viewer ref={dialog} className={styles.viewer} aria-label={selected?.title ?? title} onClose={() => select(null)}>
        <div className={styles.toolbar}>
          <strong>{selected?.title ?? title}</strong>
          <form method="dialog"><button aria-label="Close structure viewer">×</button></form>
        </div>
        {selected && <>
          <Image width={1440} height={1440} unoptimized src={selected.image} alt={selected.alt} loading="eager" />
          <FigureSwitcher inDialog label="Structure views" options={views.map(view => view.label)}
            selected={index ?? 0} select={select} />
          <p aria-live="polite">{selected.description}</p>
        </>}
      </dialog>
    </>
  );
}

StructureViewer.states = controlStates("[data-structure-viewer] [data-figure-switcher] button", "[data-structure-viewer]:not([open])");
