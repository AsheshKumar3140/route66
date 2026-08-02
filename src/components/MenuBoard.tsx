import type { MenuItem, SiteContent } from "@/lib/types";

type Props = {
  content: SiteContent;
};

function formatPrice(item: MenuItem) {
  return `${item.currency} ${item.price}`;
}

export function MenuBoard({ content }: Props) {
  return (
    <section
      id="menu"
      className="grain relative bg-charcoal-2 px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center md:mb-14">
          <p className="text-[11px] uppercase tracking-[0.28em] text-mustard">
            On the board tonight
          </p>
          <h2 className="mt-2 font-display text-5xl tracking-[0.08em] text-paper md:text-7xl">
            Menu
          </h2>
          <p className="mt-3 text-sm text-metal">
            Prices and items update from one place — ask if something looks off.
          </p>
        </div>

        <ul className="space-y-2">
          {content.menu.map((item) => (
            <li
              key={item.id}
              className="paper-slat flex items-start justify-between gap-4 px-4 py-3 md:px-5 md:py-4"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-2xl tracking-[0.06em] md:text-3xl">
                    {item.name}
                  </h3>
                  {item.tag ? (
                    <span className="bg-tomato px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-paper">
                      {item.tag}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-sm text-[#5c5244]">{item.desc}</p>
              </div>
              <p className="shrink-0 font-display text-2xl tracking-wide md:text-3xl">
                {formatPrice(item)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
