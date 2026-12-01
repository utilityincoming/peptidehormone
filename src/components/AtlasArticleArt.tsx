import Image from "next/image";

export default function AtlasArticleArt({ className = "" }: { className?: string }) {
  return (
    <picture className={`block aspect-[3/1] overflow-hidden rounded-sm border border-ink/10 ${className}`}>
      <source media="(max-width: 767px)" srcSet="/artwork/atlas-article-header-small.webp" />
      <Image
        unoptimized
        src="/artwork/atlas-article-header.webp"
        alt=""
        width={1440}
        height={720}
        className="block size-full object-cover"
      />
    </picture>
  );
}
