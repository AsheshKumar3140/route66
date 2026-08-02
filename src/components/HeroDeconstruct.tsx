"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SiteContent } from "@/lib/types";
import { HERO_LANDED, LAYER_STAGE } from "@/lib/types";
import { AnatomyList } from "@/components/AnatomyList";
import { Backdrop } from "@/components/Backdrop";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: SiteContent;
  /** Held false until the loading overlay clears, so ScrollTrigger only
   *  measures the page once the layout it pins against is final. */
  ready: boolean;
};

const FALLBACK = { scale: 0.75, stacked: 0, exploded: 0 };

// Keep in sync with COMPACT_FIT in globals.css and the lg: breakpoint below.
const COMPACT_QUERY = "(max-width: 1023px)";
const COMPACT_FIT = 0.66;

// How far through the pinned scroll the burger finishes settling. Everything
// before this is scrubbed; the anatomy beat after it runs on its own clock.
// Wide screens only need the tail to cover that beat, so the swap sits late.
// Phones read captions off the tail, so theirs starts earlier to leave room.
const SWAP_WIDE = 0.62;
const SWAP_COMPACT = 0.42;

// Pin length. Past the swap there is nothing left to scrub, so any surplus is
// scroll that holds the viewport and shows nothing.
const PIN_WIDE = "+=110%";
const PIN_COMPACT = "+=190%";

// The opened stack is taller than the photo it grows out of; on wide screens
// the full spread would push the bottom bun past the fold.
const SPREAD_WIDE = 0.92;

// The photo's opening pose: larger, lower and leaning left. Phase A then
// scrubs it clockwise into HERO_LANDED.rotation so the shield settles onto the
// anatomy bun's orientation instead of snapping at the handoff.
const POSE = { scale: 1.05, y: 60, rotation: -1.2 };

// Phase A lands the photo on HERO_LANDED, the pose the stacked anatomy is
// aligned against. The bun carries the 66 shield and is what the eye tracks.

export function HeroDeconstruct({ content, ready }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wholeRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const captionsRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const layers = content.layers;

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const whole = wholeRef.current;
    if (!section || !stage || !whole || !ready) return;

    const pieces = gsap.utils.toArray<HTMLElement>("[data-piece]", stage);
    const labels = gsap.utils.toArray<HTMLElement>("[data-label]", labelsRef.current);
    const captions = gsap.utils.toArray<HTMLElement>("[data-caption]", captionsRef.current);
    const stageOf = (el: HTMLElement) => LAYER_STAGE[el.dataset.piece ?? ""] ?? FALLBACK;

    // matchMedia rebuilds on breakpoint or motion-preference changes, so the
    // fit factor can never go stale against the CSS after a resize or rotate.
    const mm = gsap.matchMedia();

    mm.add(
      {
        compact: COMPACT_QUERY,
        // Complementary to `compact` on purpose: matchMedia skips the callback
        // entirely unless at least one condition matches.
        wide: "(min-width: 1024px)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { compact, reduce } = ctx.conditions as {
          compact: boolean;
          reduce: boolean;
        };

        // One factor for scale and offsets alike: scaling them independently
        // would pull the assembled burger apart on small screens.
        const fit = compact ? COMPACT_FIT : 1;
        const swapAt = compact ? SWAP_COMPACT : SWAP_WIDE;
        const spread = compact ? 1 : SPREAD_WIDE;
        // The intro fades out above the stage, so the opened stack rides up
        // into that space. Compact needs more of it to clear the caption.
        const lift = compact ? 44 : 30;
        const landedY = HERO_LANDED.y * fit;
        const landedScale = HERO_LANDED.scale * fit;
        const openY = (el: HTMLElement) =>
          stageOf(el).exploded * fit * spread - lift;
        const stackedY = (el: HTMLElement) => stageOf(el).stacked * fit;

        if (reduce) {
          gsap.set(cueRef.current, { opacity: 0 });
          gsap.set(whole, { opacity: 0 });
          pieces.forEach((el) => {
            gsap.set(el, {
              y: openY(el),
              scale: stageOf(el).scale * fit,
              opacity: 1,
              visibility: "visible",
            });
          });
          gsap.set(labels, { opacity: 1, x: 0 });
          gsap.set(captions.at(-1) ?? [], { opacity: 1 });
          return;
        }

        // At rest and all through phase A the only burger on screen is the
        // photograph. The layers stay fully out of the frame until the beat.
        gsap.set(whole, {
          opacity: 1,
          scale: POSE.scale * fit,
          y: POSE.y * fit,
          rotation: POSE.rotation,
        });
        pieces.forEach((el) => {
          gsap.set(el, {
            y: stackedY(el),
            scale: stageOf(el).scale * fit,
            opacity: 0,
            visibility: "hidden",
          });
        });
        gsap.set(labels, { opacity: 0, x: -14 });
        gsap.set(captions, { opacity: 0 });

        // Phase B: one self-running beat, deliberately not tied to scroll. The
        // layers cross over from the photo while already pulling apart, so the
        // motion carries the eye past any residual silhouette difference.
        const openBeat = gsap.timeline({ paused: true });
        openBeat
          .set(pieces, { visibility: "visible" }, 0)
          // The layers reach full opacity before the photo has finished
          // leaving, so the two overlap instead of dipping through a gap.
          .to(pieces, { opacity: 1, duration: 0.34, ease: "power1.in" }, 0)
          .to(whole, { opacity: 0, duration: 0.5, ease: "power2.in" }, 0.04);
        pieces.forEach((el) => {
          openBeat.to(
            el,
            { y: openY(el), duration: 1.45, ease: "power2.inOut" },
            0.06
          );
        });
        if (!compact) {
          labels.forEach((el, i) => {
            openBeat.to(
              el,
              { opacity: 1, x: 0, duration: 0.4, ease: "power1.out" },
              0.5 + i * 0.075
            );
          });
        }

        let opened = false;

        // Phase A: the only scrubbed part. The burger settles from its opening
        // pose into the position the anatomy opens from.
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: compact ? PIN_COMPACT : PIN_WIDE,
            pin: true,
            // Light smoothing only: more than this reads as input lag.
            scrub: 0.5,
            anticipatePin: 0,
            onUpdate: (self) => {
              if (!opened && self.progress >= swapAt) {
                opened = true;
                openBeat.play();
              } else if (opened && self.progress < swapAt - 0.03) {
                opened = false;
                openBeat.reverse();
              }
            },
          },
        });

        // Motion from the first pixel of scroll: the photo itself settles, and
        // arrives on the anatomy's scale exactly as the beat takes over.
        tl.to(
          whole,
          {
            scale: landedScale,
            y: landedY,
            rotation: HERO_LANDED.rotation,
            ease: "power2.out",
            duration: swapAt,
          },
          0
        )
          .to(cueRef.current, { opacity: 0, duration: 0.1 }, 0)
          .to(
            introRef.current,
            { opacity: 0, y: -28, duration: swapAt * 0.85 },
            0.02
          );

        // Phones show one caption at a time, so they ride the scroll left over
        // after the beat — which also gives the tail of the pin a purpose.
        if (compact) {
          const from = swapAt + 0.14;
          const span = (1 - from) / captions.length;
          captions.forEach((el, i) => {
            const at = from + i * span;
            tl.to(el, { opacity: 1, duration: span * 0.3 }, at);
            if (i < captions.length - 1) {
              tl.to(el, { opacity: 0, duration: span * 0.3 }, at + span * 0.7);
            }
          });
        }

        // Pad the timeline to a full unit so scroll progress and timeline
        // progress line up, keeping SWAP_AT meaningful.
        tl.to({}, { duration: 1 }, 0);
      }
    );

    // The hero images decode after mount and the overlay unmounts around the
    // same time; re-measure so the pin distance is not based on a stale layout.
    const refresh = () => ScrollTrigger.refresh();
    const raf = requestAnimationFrame(refresh);
    window.addEventListener("load", refresh);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, [layers, ready]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative h-[100svh] overflow-hidden bg-charcoal"
      aria-label="Anatomy of the Route66 double burger"
    >
      <Backdrop name="anatomy-bg" priority />
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_8%,rgba(0,0,0,0.78)_76%)]" />

      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col px-5 md:px-8">
        <div ref={introRef} className="pt-9 text-center md:pt-14">
          <p className="text-[10px] uppercase tracking-[0.3em] text-mustard md:text-[11px]">
            Karachi · Double smash
          </p>
          <h1 className="mt-2 font-display text-5xl leading-none tracking-[0.06em] text-paper md:text-8xl">
            {content.site.name}
          </h1>
          <p className="mt-3 text-sm text-paper/80 md:text-base">
            {content.site.tagline}
          </p>
        </div>

        <div className="relative flex-1">
          <div
            ref={stageRef}
            className="layer-stage absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2"
          >
            {layers.map((layer, i) => {
              const rest = LAYER_STAGE[layer.id] ?? FALLBACK;
              return (
                <div
                  key={layer.id}
                  data-piece={layer.id}
                  // Hidden until the beat; the resting transform lives in CSS
                  // so the stack is already aligned the moment it appears.
                  className="layer-piece absolute inset-0 will-change-transform"
                  style={
                    {
                      zIndex: layers.length - i,
                      "--sy": rest.stacked,
                      "--ss": rest.scale,
                    } as CSSProperties
                  }
                >
                  <Image
                    src={layer.image}
                    alt=""
                    aria-hidden
                    fill
                    // The box is 460px but every layer is transform-scaled to
                    // roughly two thirds of it, so ask for detail to match.
                    sizes="320px"
                    className="object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.55)]"
                  />
                </div>
              );
            })}

            {/* The hero at rest and the thing phase A scrubs: one photograph. */}
            <div
              ref={wholeRef}
              className="hero-whole absolute inset-0 z-20 will-change-transform"
              style={
                {
                  "--py": POSE.y,
                  "--ps": POSE.scale,
                  "--pr": `${POSE.rotation}deg`,
                } as CSSProperties
              }
            >
              <Image
                src="/images/burger-double.png"
                alt="Route66 double patty burger with the 66 shield branded on the bun"
                fill
                priority
                sizes="460px"
                className="object-contain drop-shadow-[0_26px_36px_rgba(0,0,0,0.65)]"
              />
            </div>
          </div>

          <div
            ref={labelsRef}
            className="pointer-events-none absolute right-0 top-1/2 hidden w-[210px] -translate-y-1/2 space-y-3 lg:block"
          >
            {layers.map((layer, i) => (
              <div
                key={layer.id}
                data-label
                data-index={i}
                className="border-l-2 border-mustard/70 pl-3 opacity-0"
              >
                <p className="font-display text-xl leading-tight tracking-[0.08em] text-paper">
                  {layer.name}
                </p>
                <p className="text-xs leading-snug text-metal">{layer.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div ref={captionsRef} className="pb-4 lg:hidden">
          <AnatomyList layers={layers} />
        </div>

        <div ref={cueRef} className="pb-7 text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-paper/60">
            Scroll to open it up
          </p>
          <div className="mx-auto mt-2 h-8 w-px bg-gradient-to-b from-mustard to-transparent" />
        </div>
      </div>
    </section>
  );
}
