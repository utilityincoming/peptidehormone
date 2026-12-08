/** Raster exports of the original structure SVGs. All candidates preserve the viewBox ratio. */
export function ProfilePlateImage({ id, width, height, alt }: {
  id: string; width: number; height: number; alt: string;
}) {
  const wide = id === "7RYC";
  const sizes = wide ? "(min-width: 1024px) 620px, 92vw" : "(min-width: 1024px) 195px, (min-width: 640px) 27vw, 38vw";
  const widths = wide ? [480, 960, 1440] : [157, 314, 628];
  function candidates(theme: string, format: string) {
    return widths.map(w => `/artwork/structures/${id}-${theme}-${w}.${format} ${w}w`).join(", ");
  }
  return <picture>
    <source media="(prefers-color-scheme: dark)" type="image/avif" srcSet={candidates("dark", "avif")} sizes={sizes} />
    <source media="(prefers-color-scheme: dark)" type="image/webp" srcSet={candidates("dark", "webp")} sizes={sizes} />
    <source type="image/avif" srcSet={candidates("light", "avif")} sizes={sizes} />
    {/* Native picture selects the prebuilt, themed candidate without an optimizer round trip. */}
    <img src={`/artwork/structures/${id}-light-${widths[0]}.webp`} srcSet={candidates("light", "webp")} sizes={sizes}
      alt={alt} width={width} height={height} loading="lazy" decoding="async" className="block h-auto w-full" />
  </picture>;
}
