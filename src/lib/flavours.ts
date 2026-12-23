/** The six MELLO flavours, in display order. */

const pointers = import.meta.glob<{ url: string }>("../assets/flavours/*.asset.json", {
  eager: true,
  import: "default",
});

function image(name: string): string {
  const pointer = pointers[`../assets/flavours/${name}.webp.asset.json`];
  if (!pointer) throw new Error(`Missing flavour image: ${name}`);
  return pointer.url;
}

/** One floating ingredient: centre (% of screen), width (vmin), blur and parallax depth. */
export type Bit = {
  src: string;
  x: number;
  y: number;
  s: number;
  rotate: number;
  depth: number;
  front: boolean;
  blur: number;
};

type BitSpec = [n: number, x: number, y: number, s: number, rotate: number, front?: boolean, blur?: number];

export type Flavour = {
  id: "strawberry" | "blueberry" | "mango" | "kiwi" | "chocolate" | "vanilla";
  name: string;
  product: string;
  description: string;
  /** Short line for the shake menu. */
  blurb: string;
  /** Sample price in US dollars until real prices are given. */
  price: number;
  tags: [string, string, string];
  kcal: number;
  ml: number;
  /** Width of the name in em, used to stretch the giant headline across the screen. */
  em: number;
  cup: string;
  wave: string;
  bits: Bit[];
};

function bits(id: string, specs: BitSpec[]): Bit[] {
  return specs.map(([n, x, y, s, rotate, front = false, blur = 0]) => ({
    src: image(`${id}-bit${n}`),
    x,
    y,
    s,
    rotate,
    front,
    blur,
    depth: blur ? 10 : front ? 34 : 20,
  }));
}

function flavour(data: Omit<Flavour, "cup" | "wave" | "bits">, specs: BitSpec[]): Flavour {
  return {
    ...data,
    cup: image(`${data.id}-cup`),
    wave: image(`${data.id}-wave`),
    bits: bits(data.id, specs),
  };
}

export const flavours: Flavour[] = [
  flavour(
    {
      id: "strawberry",
      name: "Strawberry",
      product: "Strawberry Bliss",
      description: "Sun-ripened strawberries whirled into silky vanilla cream.",
      blurb: "Pink, fruity and smooth: the one that starts it all.",
      price: 6.50,
      tags: ["Fruity", "Creamy", "Classic"],
      kcal: 350,
      ml: 250,
      em: 4.64,
    },
    [
      [1, 23, 29, 12, -16],
      [2, 40, 53, 13, 12, true],
      [4, 17, 63, 11, 18],
      [5, 69, 76, 16, -10, true],
      [3, 85, 68, 22, 6, true],
      [2, 79, 31, 7, 34, false, 3],
    ],
  ),
  flavour(
    {
      id: "blueberry",
      name: "Blueberry",
      product: "Blueberry Velvet",
      description: "Plump wild blueberries folded into a deep violet, velvety shake.",
      blurb: "Deep violet, velvety and berry-bright.",
      price: 6.75,
      tags: ["Berry", "Velvety", "Tangy"],
      kcal: 320,
      ml: 250,
      em: 4.06,
    },
    [
      [4, 17, 30, 15, -14],
      [1, 38, 46, 11, 0, true],
      [2, 25, 67, 8, 24],
      [5, 66, 68, 13, 14, true],
      [3, 85, 58, 17, -18, true],
      [1, 75, 31, 7, 50, false, 3],
    ],
  ),
  flavour(
    {
      id: "mango",
      name: "Mango",
      product: "Mango Sunburst",
      description: "Golden mango blended thick, bright and full of summer.",
      blurb: "A thick golden swirl with a sunny, tropical mood.",
      price: 6.75,
      tags: ["Tropical", "Sunny", "Smooth"],
      kcal: 340,
      ml: 250,
      em: 2.8,
    },
    [
      [1, 17, 37, 21, -12],
      [3, 37, 57, 10, 18, true],
      [5, 24, 68, 14, -24],
      [4, 65, 72, 11, -14, true],
      [2, 82, 62, 23, 8, true],
      [3, 75, 31, 7, 40, false, 3],
    ],
  ),
  flavour(
    {
      id: "kiwi",
      name: "Kiwi",
      product: "Kiwi Breeze",
      description: "Zesty green kiwi with a cool, creamy finish and a little crunch.",
      blurb: "Green, zesty and a little bit cheeky.",
      price: 6.50,
      tags: ["Zesty", "Fresh", "Light"],
      kcal: 290,
      ml: 250,
      em: 1.95,
    },
    [
      [1, 14, 27, 13, -10],
      [3, 37, 49, 11, 22, true],
      [2, 22, 64, 15, -20],
      [4, 68, 74, 16, 12, true],
      [5, 85, 55, 17, -28, true],
      [1, 83, 31, 9, 30, false, 2],
    ],
  ),
  flavour(
    {
      id: "chocolate",
      name: "Chocolate",
      product: "Double Cocoa",
      description: "Dark cocoa and milk chocolate, rippled thick and slow.",
      blurb: "Dark and milk chocolate in one rich ripple.",
      price: 7.00,
      tags: ["Rich", "Indulgent", "Cocoa"],
      kcal: 420,
      ml: 250,
      em: 3.98,
    },
    [
      [1, 20, 31, 15, -18],
      [2, 39, 56, 10, 14, true],
      [4, 19, 64, 12, 0],
      [3, 67, 72, 14, 20, true],
      [5, 84, 61, 20, -12, true],
      [3, 78, 31, 8, -35, false, 3],
    ],
  ),
  flavour(
    {
      id: "vanilla",
      name: "Vanilla",
      product: "Vanilla Cloud",
      description: "Real vanilla bean, cold cream and a whipped, cloud-soft crown.",
      blurb: "Soft, creamy and crowned with whipped swirls.",
      price: 6.25,
      tags: ["Bean", "Silky", "Whipped"],
      kcal: 360,
      ml: 250,
      em: 2.82,
    },
    [
      [3, 19, 31, 16, -14],
      [2, 35, 56, 18, -18, true],
      [4, 17, 66, 12, 8],
      [1, 68, 58, 23, 14, true],
      [5, 85, 70, 19, 6, true],
      [3, 77, 31, 8, 36, false, 3],
    ],
  ),
];

/** Index after moving `step` places, wrapping around at both ends. */
export function wrapIndex(index: number, step: number): number {
  return (((index + step) % flavours.length) + flavours.length) % flavours.length;
}

const price = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function formatPrice(value: number): string {
  return price.format(value);
}
