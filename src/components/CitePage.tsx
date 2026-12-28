"use client";

import { useState } from "react";
import { citationFormats, type CitationRecord } from "@/lib/page-citation";

export function CitePage(record: CitationRecord) {
  const {key, vancouver, apa, bib, ris} = citationFormats(record);
  const [status, setStatus] = useState("");
  async function copy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(label + " copied.");
    } catch {
      setStatus("Select the text below to copy it manually.");
    }
  }
  const action = "inline-flex items-center min-h-11 text-accent underline underline-offset-4";
  return <details data-page-citation className="my-4 max-w-prose text-sm leading-6 text-secondary [overflow-wrap:anywhere]">
    <summary className="cursor-pointer py-2 font-medium text-accent">{record.version ? "Cite this dataset" : "Cite this page"}</summary>
    <div className="space-y-3 border-l-2 border-ink/15 pl-4">
      <div className="flex flex-wrap gap-x-5">
        <button type="button" className={action} onClick={()=>copy("Canonical link",record.canonical)}>Copy canonical link</button>
        <a download={key+".bib"} className={action} href={"data:application/x-bibtex;charset=utf-8,"+encodeURIComponent(bib)}>BibTeX</a>
        <a download={key+".ris"} className={action} href={"data:application/x-research-info-systems;charset=utf-8,"+encodeURIComponent(ris)}>RIS</a>
      </div>
      <p role="status">{status}</p>
      {record.canonical !== record.url && <p>Canonical record · {record.canonical}. Citations below identify the exact page you read.</p>}
      {([["Vancouver",vancouver],["APA",apa]] as const).map(([label,text]) => <div key={label}>
        <button className={action} type="button" onClick={()=>copy(label,text)}>Copy {label}</button>
        <p className="select-all">{text}</p>
      </div>)}
    </div>
  </details>;
}
