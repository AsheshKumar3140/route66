type Props = {
  /** Basename under /images, e.g. "anatomy-bg". Expects a landscape
   *  `<name>.webp` and a portrait `<name>-portrait.webp` beside it. */
  name: string;
  alt?: string;
  priority?: boolean;
  className?: string;
};

// Landscape plates crop badly on a portrait phone — the wall stencil and the
// light pool fall outside the frame. <picture> swaps the source rather than the
// crop, and next/image has no art-direction equivalent, so these are
// pre-resized by scripts/optimize-bg.mjs instead.
export function Backdrop({ name, alt = "", priority, className }: Props) {
  return (
    <picture>
      <source
        media="(max-width: 767px)"
        srcSet={`/images/${name}-portrait.webp`}
      />
      <source srcSet={`/images/${name}.webp`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/${name}.webp`}
        alt={alt}
        aria-hidden={alt ? undefined : true}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover object-center ${
          className ?? ""
        }`}
      />
    </picture>
  );
}
