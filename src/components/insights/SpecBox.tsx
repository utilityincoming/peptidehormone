import { Callout } from "@/components/insight";

const items = [
  "Product name, container and fill volume",
  "Benzyl alcohol concentration for that vial",
  "Hospira’s labeled pH range of 4.5 to 7.0",
  "Lot number on the vial and the matching certificate",
  "Sterility and endotoxin results for that lot",
  "Intact seal, clear liquid and legible expiration date",
];

export function SpecBox() {
  return (
    <Callout noteId="in-spec" label="What to check on the vial and in the records">
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-7 text-secondary">
            <span aria-hidden className="text-accent">☐</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Callout>
  );
}
