import Image from "next/image";
import type { SiteContent } from "@/lib/types";

type Props = {
  content: SiteContent;
};

export function Gallery({ content }: Props) {
  return (
    <section id="vibe" className="bg-charcoal px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-xl md:mb-14">
          <p className="text-[11px] uppercase tracking-[0.28em] text-mustard">
            On the route
          </p>
          <h2 className="mt-2 font-display text-5xl tracking-[0.06em] text-paper md:text-6xl">
            Double the flavor. One Route 66.
          </h2>
        </div>

        <div className="grid gap-3 md:auto-rows-[13rem] md:grid-cols-3 md:gap-4 lg:auto-rows-[15rem]">
          {content.gallery.map((shot, i) => (
            <div
              key={shot.src}
              className={`relative aspect-[4/3] overflow-hidden border border-white/10 md:aspect-auto ${
                i === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes={
                  i === 0
                    ? "(max-width: 768px) 100vw, 66vw"
                    : "(max-width: 768px) 100vw, 33vw"
                }
                className="object-cover transition duration-700 hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
