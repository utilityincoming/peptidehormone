export function EditorCredit({ specialty }: { specialty: string }) {
  return <p data-editor className="mt-3 text-sm text-secondary">Reviewed by the editorial team · {specialty}</p>;
}
