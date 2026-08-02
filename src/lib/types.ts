export type MenuTag = string | null;

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  currency: string;
  desc: string;
  tag: MenuTag;
  featured: boolean;
};

export type Layer = {
  id: string;
  image: string;
  name: string;
  note: string;
};

export type SiteContent = {
  site: {
    name: string;
    tagline: string;
    announcement: string | null;
    loadingText: string;
  };
  hero: {
    signTitle: string;
    signSubtitle: string;
    ctaLabel: string;
    ctaHref: string;
  };
  menu: MenuItem[];
  payments: string[];
  hours: { days: string; open: string; close: string }[];
  location: {
    label: string;
    address: string;
    mapsUrl: string;
  };
  contact: {
    phone: string;
    whatsapp: string;
    instagram: string;
  };
  story: {
    heading: string;
    body: string;
  };
  layers: Layer[];
  gallery: { src: string; alt: string }[];
};

// Where the scrubbed opening move settles the hero photograph: the pose the
// anatomy opens out of, and the pose the stacked layers are aligned against.
// rotation is clockwise-positive (CSS). Tuned so the hero's seared 66 shield
// lands at the same tilt as the standalone top-bun layer at handoff.
export const HERO_LANDED = { scale: 0.84, y: 26.5, rotation: 6 };

// Every layer PNG frames its ingredient at a different size and sits at a
// different height inside its 1024px square, so both numbers below are derived
// from the measured alpha bounds (see scripts/measure-layers.mjs) rather than
// eyeballed:
//   scale   — sized so the set is physically plausible together: the smash
//             patty is the widest thing, then lettuce, then bun, then cheese.
//   stacked — places each ingredient's bottom edge just below the one above, so
//             only a sliver shows and the pile reads as one whole burger.
// Both are px/multipliers at the 460px desktop stage and are scaled by a single
// fit factor on smaller screens, so the assembly holds its shape at any size.
export const LAYER_STAGE: Record<
  string,
  { scale: number; stacked: number; exploded: number }
> = {
  "top-bun": { scale: 0.698, stacked: -85, exploded: -268 },
  sauce: { scale: 0.565, stacked: -46, exploded: -191 },
  "cheese-top": { scale: 0.592, stacked: -11, exploded: -115 },
  "patty-top": { scale: 0.669, stacked: 4, exploded: -38 },
  "cheese-bottom": { scale: 0.592, stacked: 40, exploded: 38 },
  "patty-bottom": { scale: 0.669, stacked: 55, exploded: 115 },
  greens: { scale: 0.642, stacked: 44, exploded: 191 },
  "bottom-bun": { scale: 0.544, stacked: 130, exploded: 268 },
};
