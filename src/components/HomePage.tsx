"use client";

import { useCallback, useState } from "react";
import type { SiteContent } from "@/lib/types";
import { LoadingScreen } from "@/components/LoadingScreen";
import { HeroDeconstruct } from "@/components/HeroDeconstruct";
import { Hero } from "@/components/Hero";
import { Story } from "@/components/Story";
import { MenuBoard } from "@/components/MenuBoard";
import { Gallery } from "@/components/Gallery";
import { FindUs } from "@/components/FindUs";
import { Footer } from "@/components/Footer";

type Props = {
  content: SiteContent;
};

export function HomePage({ content }: Props) {
  const [ready, setReady] = useState(false);
  const onDone = useCallback(() => setReady(true), []);

  return (
    <>
      {!ready ? (
        <LoadingScreen text={content.site.loadingText} onDone={onDone} />
      ) : null}

      {content.site.announcement ? (
        <div className="bg-tomato px-4 py-2 text-center text-xs uppercase tracking-[0.18em] text-paper">
          {content.site.announcement}
        </div>
      ) : null}

      <main
        className={`transition-opacity duration-500 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        <HeroDeconstruct content={content} ready={ready} />
        <Hero content={content} />
        <Story content={content} />
        <MenuBoard content={content} />
        <Gallery content={content} />
        <FindUs content={content} />
        <Footer content={content} />
      </main>
    </>
  );
}
