import type { MenuItem, SiteContent } from "@/lib/types";
import { Backdrop } from "@/components/Backdrop";

type Props = {
  content: SiteContent;
};

function formatPrice(item: MenuItem) {
  return `${item.currency} ${item.price}`;
}

export function Hero({ content }: Props) {
  const featured = content.menu.filter((m) => m.featured).slice(0, 5);

  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden bg-charcoal"
    >
      <Backdrop name="hero-plate" alt="Route66 stall counter at night" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-between px-5 py-8 md:px-8 md:py-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-mustard">
              Malir Cant · Food Street
            </p>
            <h2 className="mt-2 font-display text-5xl leading-none tracking-[0.06em] text-paper md:text-7xl">
              The counter
            </h2>
            <p className="mt-3 max-w-sm text-sm text-paper/80 md:text-base">
              {content.location.label}
            </p>
          </div>
          <a
            href={content.hero.ctaHref}
            className="hidden border border-mustard/70 bg-charcoal/60 px-4 py-2 text-xs uppercase tracking-[0.2em] text-mustard backdrop-blur-sm transition hover:bg-mustard hover:text-charcoal md:inline-block"
          >
            {content.hero.ctaLabel}
          </a>
        </div>

        <div className="mt-auto grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <div className="max-w-md">
            <div className="border border-white/15 bg-black/55 px-4 py-3 shadow-lg backdrop-blur-[2px]">
              <p className="font-display text-3xl tracking-[0.12em] text-mustard md:text-4xl">
                {content.hero.signTitle}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.22em] text-paper/75">
                {content.hero.signSubtitle}
              </p>
            </div>

            <div className="mt-4 space-y-1.5">
              {featured.map((item) => (
                <div
                  key={item.id}
                  className="paper-slat flex items-baseline justify-between gap-3 px-3 py-2"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-medium tracking-wide">
                        {item.name}
                      </span>
                      {item.tag ? (
                        <span className="shrink-0 bg-tomato px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-paper">
                          {item.tag}
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <span className="shrink-0 font-display text-lg tracking-wide">
                    {formatPrice(item)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="justify-self-start md:justify-self-end">
            <div className="rotate-[-2deg] border border-dashed border-white/25 bg-[#f4efe4] px-4 py-3 text-[#1a1510] shadow-md">
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#6b5e4a]">
                We take
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {content.payments.map((p) => (
                  <li
                    key={p}
                    className="border border-[#1a1510]/25 bg-white/50 px-2 py-1 text-xs font-medium uppercase tracking-wider"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={content.hero.ctaHref}
              className="mt-5 inline-block border border-mustard bg-mustard px-5 py-3 text-xs uppercase tracking-[0.22em] text-charcoal transition hover:bg-paper md:hidden"
            >
              {content.hero.ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
