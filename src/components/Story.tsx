import Image from "next/image";
import type { SiteContent } from "@/lib/types";

type Props = {
  content: SiteContent;
};

export function Story({ content }: Props) {
  return (
    <section id="story" className="bg-charcoal px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden border border-white/10 md:aspect-[4/5]">
          <Image
            src="/images/gallery-storefront.jpg"
            alt="Route66 glowing shield at Freddy’s Food Street"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-mustard">
            The stall
          </p>
          <h2 className="mt-3 font-display text-5xl tracking-[0.06em] text-paper md:text-6xl">
            {content.story.heading}
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-metal md:text-lg">
            {content.story.body}
          </p>
        </div>
      </div>
    </section>
  );
}
