import Image from "next/image";

export default function AtlasArticleArt({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <picture className={`block aspect-[3/1] overflow-hidden rounded-sm border border-ink/10 ${className}`}>
      <source type="image/avif" media="(max-width: 767px)"
        srcSet="/artwork/atlas-article-header-360.avif 360w, /artwork/atlas-article-header-720.avif 720w" sizes="calc(100vw - 2rem)" />
      <source type="image/avif" srcSet="/artwork/atlas-article-header-1440.avif" />
      <source media="(max-width: 767px)" srcSet="/artwork/atlas-article-header-small.webp" />
      <Image
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        unoptimized
        src="/artwork/atlas-article-header.webp"
        alt="Engraving-style illustration of folded rock strata in sage and sand, with hills and a river valley behind"
        width={1440}
        height={480}
        className="block size-full object-cover"
      />
    </picture>
  );
}
