// Preserve token boundaries while accepting typographic dashes and unit spellings.
export function searchText(text: string) {
  return text.toLowerCase().normalize("NFKC").replace(/\p{Pd}/gu, "-")
    .replace(/α/g, "alpha").replace(/β/g, "beta").replace(/μg/g, "mcg")
    .replace(/signalling/g, "signaling").replace(/analogue/g, "analog");
}
