import { updatesEnabled } from "@/lib/updates";
import UpdatesForm from "./UpdatesForm";

export function EvidenceUpdates() {
  if (!updatesEnabled()) return null;
  return <section className="my-8 max-w-xl rounded-xl border border-ink/15 bg-panel/50 p-5">
    <h2 className="font-display text-lg font-semibold">Evidence updates</h2>
    <p className="my-2 text-sm leading-6 text-secondary">Get occasional emails when a molecule’s evidence grade or regulatory status changes. Confirm by email to subscribe.</p>
    <UpdatesForm />
  </section>;
}
