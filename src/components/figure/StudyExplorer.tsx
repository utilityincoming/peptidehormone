"use client";

import { useState } from "react";
import { FigureSwitcher } from "./FigureSwitcher";
import styles from "./pathway.module.css";

export type Study = { when: string; label: string; href: string; summary: string };

export function StudyExplorer({ studies }: { studies: Study[] }) {
  const [selected, select] = useState(0);
  const study = studies[selected];
  return (
    <div className={styles.pathway}>
      <FigureSwitcher label="Study timeline" options={studies.map(s => s.when)} selected={selected} select={select} />
      <div aria-live="polite" aria-atomic="true" className="pt-5">
        <p><a className="font-semibold underline underline-offset-4" href={study.href}>{study.label}</a></p>
        <p>{study.summary}</p>
      </div>
    </div>
  );
}
