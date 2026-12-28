import { corrections } from "@/lib/corrections";

export function CorrectionLink({ path }: { path: string }) {
  const entry = corrections.find(item => item.path === path);
  if (!entry) return null;
  return <p className="my-3 text-sm text-secondary">
    <a href={"/corrections#" + entry.id} className="text-accent underline underline-offset-4">Correction · {entry.title}</a>
    {" · "}<time>{entry.date}</time>
  </p>;
}
