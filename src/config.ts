/**
 * Everything you would change to make this yours lives here: the
 * brand, the navigation and the five honeys.
 *
 * Images are in /public/img:
 *   jar-0N.webp       a product cut-out (transparent background)
 *   balloons-0N.webp  a bunch of balloons, strings meeting at the bottom centre
 *   world-0N.webp     the wide landscape behind that product
 *   bit-0N.webp       bees, a butterfly, petals and clouds
 */

export const BRAND = {
  name: "Honeycomb",
  tagline: "Wild honey, one valley at a time",
  currency: "₹",
};

export const NAV = [
  { label: "Our Products", href: "#products" },
  { label: "Our story", href: "#story" },
  { label: "Recipes", href: "#recipes" },
] as const;

/** The two jar sizes on offer. */
export const SIZES = ["250 g", "500 g"] as const;

/**
 * Where on the product image the strings are tied, as a fraction of its
 * width from the left. These jars have a dipper sticking out to the
 * right, so the lid's centre is left of the image's centre. For a
 * symmetrical product use 0.5.
 */
export const HANG = 0.425;

export type Honey = {
  jar: string;
  balloons: string;
  world: string;
  /** the huge word in the sky */
  word: string;
  name: string;
  line: string;
  /** three words for the chips on the card */
  tags: [string, string, string];
  story: string;
  origin: string;
  harvest: string;
  pairs: string;
  /** tasting notes, each out of 5 */
  taste: { sweet: number; floral: number; body: number };
  /** price for each entry in SIZES */
  prices: [number, number];
  /** button colour, text colour on the glass panels, and the colour of the pollen in the air */
  accent: string;
  ink: string;
  spark: [number, number, number];
};

export const HONEYS: Honey[] = [
  { jar: "jar-01.webp", balloons: "balloons-01.webp", world: "/img/garden-01.jpg", word: "Lavender", name: "Lavender honey",
    line: "Pale, perfumed and slow to set. Gathered at dusk when the fields hum.",
    tags: ["Floral", "Light", "Slow to set"],
    story: "Our bees work the high lavender for three weeks in July. The honey is light in colour and carries the flower all the way through, with a clean finish.",
    origin: "Valensole plateau", harvest: "Late July", pairs: "Goat's cheese, shortbread, Earl Grey",
    taste: { sweet: 3, floral: 5, body: 2 }, prices: [14, 24], accent: "#8a4fd6", ink: "#2c1750", spark: [1.0, 0.93, 0.75] },
  { jar: "jar-02.webp", balloons: "balloons-02.webp", world: "/img/garden-02.jpg", word: "Blossom", name: "Orange blossom honey",
    line: "Bright and citrusy, with the scent of a grove in flower.",
    tags: ["Citrusy", "Runny", "Bright"],
    story: "For two weeks each spring the groves turn white with blossom. This is the honey from that fortnight: amber, runny and unmistakably orange.",
    origin: "Valencia groves", harvest: "April", pairs: "Yoghurt, almond cake, black tea",
    taste: { sweet: 4, floral: 4, body: 3 }, prices: [13, 22], accent: "#ef7a1a", ink: "#4a2408", spark: [1.0, 0.96, 0.78] },
  { jar: "jar-03.webp", balloons: "balloons-03.webp", world: "/img/garden-03.jpg", word: "Sunflower", name: "Sunflower honey",
    line: "Golden, thick and buttery. It sets into a spoonable cream.",
    tags: ["Buttery", "Creamed", "Golden"],
    story: "Sunflower honey crystallises within weeks into a soft, pale cream. We stir it by hand as it sets, so it spreads like butter.",
    origin: "The Tisza plain", harvest: "August", pairs: "Warm toast, porridge, sharp cheddar",
    taste: { sweet: 4, floral: 2, body: 5 }, prices: [11, 19], accent: "#e2a200", ink: "#4a3300", spark: [1.0, 0.98, 0.8] },
  { jar: "jar-04.webp", balloons: "balloons-04.webp", world: "/img/garden-04.jpg", word: "Heather", name: "Heather honey",
    line: "Dark, jelly-thick and a little wild, with a smoky edge.",
    tags: ["Smoky", "Thick", "Bold"],
    story: "Heather honey is so thick it must be pressed from the comb. It is the least sweet of the five and the one people come back for.",
    origin: "Cairngorm moors", harvest: "September", pairs: "Oatcakes, blue cheese, whisky",
    taste: { sweet: 2, floral: 4, body: 5 }, prices: [17, 29], accent: "#dc417a", ink: "#4d0f2a", spark: [1.0, 0.9, 0.93] },
  { jar: "jar-05.webp", balloons: "balloons-05.webp", world: "/img/garden-05.jpg", word: "Clover", name: "Clover honey",
    line: "Mild, grassy and gentle. The one for every day.",
    tags: ["Mild", "Grassy", "Everyday"],
    story: "White clover gives the honey most people picture: light, mild and easy. Ours comes from meadows that are never sprayed.",
    origin: "Shannon meadows", harvest: "June", pairs: "Pancakes, lemon tea, everything",
    taste: { sweet: 5, floral: 2, body: 2 }, prices: [10, 17], accent: "#2a9d45", ink: "#0f3a1c", spark: [0.96, 1.0, 0.8] },
];
