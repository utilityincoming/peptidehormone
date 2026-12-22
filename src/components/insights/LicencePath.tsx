import { Callout } from "@/components/insight";

export function LicencePath() {
  return (
    <Callout noteId="licence-path" label="Who to ask about an order">
      <dl className="mt-4 divide-y divide-ink/20 border-y border-ink/20 text-sm leading-6">
        <div className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-5">
          <dt className="font-semibold">For a clinic</dt>
          <dd>Ask your medical supplier what license information it needs and how many vials it will ship.</dd>
        </div>
        <div className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-5">
          <dt className="font-semibold">For yourself</dt>
          <dd>Ask your pharmacist or clinic to check the prescription and local availability.</dd>
        </div>
      </dl>
    </Callout>
  );
}
