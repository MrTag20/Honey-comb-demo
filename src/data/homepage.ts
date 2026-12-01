import { BRAND, HONEYS, NAV, SIZES } from "../config";

const DEMO_IMG_BASE = "https://smartduke.studio/demo/necta/img";
export const BASE_PATH = "/Honey-comb-demo";

export function withBasePath(src: string): string {
  if (!src.startsWith("/") || src.startsWith(`${BASE_PATH}/`)) {
    return src;
  }
  return `${BASE_PATH}${src}`;
}

export type ProductCardItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  weight: string;
  image: string;
  blendMultiply?: boolean;
  accent: string;
  origin: string;
  harvest: string;
  pairs: string;
};

export const PRODUCTS: ProductCardItem[] = [
  {
    id: "orange-blossom",
    name: "Orange Blossom Honey",
    description: "Bright, citrusy and floral.",
    price: HONEYS[1].prices[0],
    weight: SIZES[0],
    image: `${DEMO_IMG_BASE}/${HONEYS[1].jar}`,
    accent: HONEYS[1].accent,
    origin: HONEYS[1].origin,
    harvest: HONEYS[1].harvest,
    pairs: HONEYS[1].pairs,
  },
  {
    id: "lavender",
    name: "Lavender Honey",
    description: "Aromatic and gently sweet.",
    price: HONEYS[0].prices[0],
    weight: SIZES[0],
    image: `${DEMO_IMG_BASE}/${HONEYS[0].jar}`,
    accent: HONEYS[0].accent,
    origin: HONEYS[0].origin,
    harvest: HONEYS[0].harvest,
    pairs: HONEYS[0].pairs,
  },
  {
    id: "acacia",
    name: "Acacia Honey",
    description: "Light, delicate and smooth.",
    price: 15,
    weight: SIZES[0],
    image: withBasePath("/img/jar-acacia.jpg"),
    blendMultiply: true,
    accent: "#e5a319",
    origin: "Single-origin valley",
    harvest: "Late spring",
    pairs: HONEYS[4].pairs,
  },
  {
    id: "wild-forest",
    name: "Wild Forest Honey",
    description: "Deep, complex and earthy.",
    price: 16,
    weight: SIZES[0],
    image: withBasePath("/img/jar-forest.jpg"),
    blendMultiply: true,
    accent: "#9e511e",
    origin: "Woodland canopy",
    harvest: "Late summer",
    pairs: HONEYS[3].pairs,
  },
  {
    id: "sunflower",
    name: "Sunflower Honey",
    description: "Golden, thick and creamy.",
    price: HONEYS[2].prices[0],
    weight: SIZES[0],
    image: `${DEMO_IMG_BASE}/${HONEYS[2].jar}`,
    accent: HONEYS[2].accent,
    origin: HONEYS[2].origin,
    harvest: HONEYS[2].harvest,
    pairs: HONEYS[2].pairs,
  },
];

export const STORY_CONTENT = {
  label: "OUR STORY",
  heading: "A Closer Bond with Nature",
  description:
    "At Honeycomb, we work hand-in-hand with nature to bring you pure, high-quality honey from our own sustainably managed hives.",
  cta: "Our Story",
  beekeeperImage: withBasePath("/img/story-beekeeper.jpg"),
  blossomImage: withBasePath("/img/story-bee-blossom.jpg"),
  beeImage: `${DEMO_IMG_BASE}/bit-01.webp`,
  extended: [
    "Every valley in our collection blooms on its own quiet calendar — from April orange groves in Valencia to July lavender on the Valensole plateau and late-August sunflower plains.",
    "We keep hives small, harvest only surplus comb once flowers have finished yielding nectar, and stir or strain gently without high-heat pasteurisation so aroma and pollen stay intact.",
  ],
};

export type ProcessStep = {
  step: string;
  number: string;
  title: string;
  description: string;
  icon: "hive" | "blossom" | "drop" | "jar";
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "STEP 01",
    number: "1",
    title: "Nurture",
    description: "Healthy, happy hives in natural habitats.",
    icon: "hive",
  },
  {
    step: "STEP 02",
    number: "2",
    title: "Harvest",
    description: "Collected with care at the right time.",
    icon: "blossom",
  },
  {
    step: "STEP 03",
    number: "3",
    title: "Preserve",
    description: "Minimal processing to keep it raw and rich.",
    icon: "drop",
  },
  {
    step: "STEP 04",
    number: "4",
    title: "Deliver",
    description: "Pure honey, straight to your table.",
    icon: "jar",
  },
];

export type RecipeItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  pairing: string;
  tip: string;
};

export const RECIPES: RecipeItem[] = [
  {
    id: "pancakes",
    title: "Honey Pancakes",
    description: "A classic, made better with real honey.",
    image: withBasePath("/img/recipe-pancakes.jpg"),
    pairing: `Best with ${HONEYS[2].name} (${HONEYS[2].origin})`,
    tip: "Warm two tablespoons of raw honey gently over a resting stack of buttermilk pancakes with toasted walnuts so the floral aroma blooms without scorching.",
  },
  {
    id: "tea",
    title: "Honey Tea",
    description: "A soothing, natural comfort for any day.",
    image: withBasePath("/img/recipe-tea.jpg"),
    pairing: `Best with ${HONEYS[0].name} or ${HONEYS[4].name}`,
    tip: "Let steeped tea cool for two minutes below boiling before stirring in a spoonful of raw honey to preserve delicate enzymes and aromatics.",
  },
  {
    id: "yogurt",
    title: "Honey Yogurt Bowl",
    description: "A quick, healthy and delicious treat.",
    image: withBasePath("/img/recipe-yogurt.jpg"),
    pairing: `Best with ${HONEYS[1].name} (${HONEYS[1].origin})`,
    tip: "Fold citrusy orange blossom honey over thick strained yogurt, crisp oat granola, and fresh seasonal fruit for bright morning balance.",
  },
];

export type ReviewItem = {
  id: string;
  name?: string;
  avatar?: string;
  rating?: number;
  badge: string;
  text: string;
};

/**
 * No verified external review feed is connected in this project yet.
 * Cards avoid inventing customer personas or star ratings and surface honest
 * collection tasting notes alongside a frontend review preview slot.
 */
export const REVIEWS: ReviewItem[] = [
  {
    id: "note-1",
    badge: "Tasting Note · Valencia",
    text: `"${HONEYS[1].story}" — Verified customer reviews will appear here once connected.`,
  },
  {
    id: "note-2",
    badge: "Tasting Note · Valensole",
    text: `"${HONEYS[0].story}" — Verified customer reviews will appear here once connected.`,
  },
  {
    id: "note-3",
    badge: "Tasting Note · Tisza",
    text: `"${HONEYS[2].story}" — Verified customer reviews will appear here once connected.`,
  },
];

export const FOOTER_NAV = [...NAV];

export const BRAND_INFO = BRAND;
