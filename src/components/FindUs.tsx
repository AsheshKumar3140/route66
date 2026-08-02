import Image from "next/image";
import type { SiteContent } from "@/lib/types";

type Props = {
  content: SiteContent;
};

export function FindUs({ content }: Props) {
  const { location, hours, contact, payments } = content;
  const wa = `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`;
  const ig = `https://instagram.com/${content.contact.instagram.replace("@", "")}`;

  return (
    <section
      id="find-us"
      className="grain relative bg-charcoal-2 px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-mustard">
            Find us
          </p>
          <h2 className="mt-2 font-display text-5xl tracking-[0.06em] text-paper md:text-6xl">
            {location.label}
          </h2>
          <p className="mt-4 max-w-md text-base text-metal">{location.address}</p>

          <div className="relative mt-8 aspect-[16/10] overflow-hidden border border-white/10">
            <Image
              src="/images/gallery-storefront.jpg"
              alt="Route66 stall exterior"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <a
            href={location.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block border border-mustard bg-mustard px-5 py-3 text-xs uppercase tracking-[0.22em] text-charcoal transition hover:bg-paper"
          >
            Get directions
          </a>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="font-display text-2xl tracking-[0.1em] text-paper">
              Hours
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-metal">
              {hours.map((h) => (
                <li
                  key={h.days}
                  className="flex justify-between gap-4 border-b border-white/10 py-2"
                >
                  <span>{h.days}</span>
                  <span className="text-paper">
                    {h.open} – {h.close}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-2xl tracking-[0.1em] text-paper">
              Contact
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  className="text-metal transition hover:text-mustard"
                  href={`tel:${contact.phone}`}
                >
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  className="text-metal transition hover:text-mustard"
                  href={wa}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  className="text-metal transition hover:text-mustard"
                  href={ig}
                  target="_blank"
                  rel="noreferrer"
                >
                  {contact.instagram}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-2xl tracking-[0.1em] text-paper">
              Payments
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {payments.map((p) => (
                <li
                  key={p}
                  className="border border-mustard/40 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-mustard"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
