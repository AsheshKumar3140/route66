"use client";

import { useEffect, useState } from "react";

type Props = {
  text: string;
  onDone: () => void;
};

export function LoadingScreen({ text, onDone }: Props) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timeout = 0;
    let raf = 0;
    const start = performance.now();
    const duration = 1600;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timeout = window.setTimeout(onDone, 220);
      }
    };

    raf = requestAnimationFrame(tick);

    // Background tabs and power-saving modes can throttle rAF, so never let the
    // overlay outlive this hard deadline.
    const bail = window.setTimeout(onDone, duration + 1200);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timeout);
      window.clearTimeout(bail);
    };
  }, [onDone]);

  return (
    <div
      className="grain fixed inset-0 z-[100] grid place-items-center bg-charcoal px-6"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="flex w-full max-w-[260px] flex-col items-center">
        <div className="relative mb-8 h-14 w-14">
          <span className="steam-puff" />
          <span className="steam-puff delay" />
          <span className="steam-puff delay2" />
        </div>

        <p className="font-display text-4xl leading-none tracking-[0.18em] text-paper">
          ROUTE66
        </p>
        <p className="mt-3 text-center text-sm tracking-wide text-metal">
          {text}
        </p>

        <div
          className="mt-7 h-[6px] w-full overflow-hidden rounded-full bg-white/12"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-mustard transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-3 font-display text-xl tracking-[0.1em] text-mustard">
          {progress}%
        </p>
      </div>
    </div>
  );
}
