import type { SiteContent } from "@/lib/types";

type Props = {
  content: SiteContent;
};

export function Footer({ content }: Props) {
  const year = new Date().getFullYear();
  const ig = `https://instagram.com/${content.contact.instagram.replace("@", "")}`;

  return (
    <footer className="border-t border-white/10 bg-charcoal px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="font-display text-3xl tracking-[0.12em] text-mustard">
          {content.site.name}
        </p>
        <div className="flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.2em] text-metal">
          <a href="#menu" className="hover:text-paper">
            Menu
          </a>
          <a href="#find-us" className="hover:text-paper">
            Find us
          </a>
          <a href={ig} target="_blank" rel="noreferrer" className="hover:text-paper">
            Instagram
          </a>
          <span>© {year}</span>
        </div>
      </div>
    </footer>
  );
}
