import type { Layer } from "@/lib/types";

type Props = {
  layers: Layer[];
};

// Phones don't have room for a label per layer, so captions share one slot and
// hand off to each other as the burger opens.
export function AnatomyList({ layers }: Props) {
  return (
    <div className="relative h-16">
      {layers.map((layer, i) => (
        <div
          key={layer.id}
          data-caption
          data-index={i}
          className="absolute inset-x-0 top-0 text-center opacity-0"
        >
          <p className="font-display text-2xl tracking-[0.08em] text-paper">
            {layer.name}
          </p>
          <p className="mx-auto mt-1 max-w-[18rem] text-xs leading-snug text-metal">
            {layer.note}
          </p>
        </div>
      ))}
    </div>
  );
}
