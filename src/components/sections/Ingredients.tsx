import type { CSSProperties } from "react";

import { Reveal } from "@/components/sections/Reveal";
import { flavours, type Flavour } from "@/lib/flavours";

type Piece = { flavour: Flavour["id"]; bit: number; className: string };

function art(id: Flavour["id"]) {
  return flavours.find((flavour) => flavour.id === id);
}

/** A round "plate" of one flavour with ingredients floating in and around it. */
function Collage({ plate, pieces }: { plate: Flavour["id"]; pieces: Piece[] }) {
  return (
    <div className={`relative mx-auto aspect-square w-full max-w-[30rem] flavour-${plate}`}>
      <div className="flavour-arch absolute inset-[8%] overflow-hidden rounded-full">
        <img
          src={art(plate)?.wave}
          alt=""
          loading="lazy"
          className="absolute inset-x-0 bottom-0 h-[52%] w-full object-cover"
        />
      </div>
      {pieces.map((piece, i) => (
        <div key={i} className={`hero-float absolute ${piece.className}`} style={{ "--i": i } as CSSProperties}>
          <img
            src={art(piece.flavour)?.bits[piece.bit]?.src}
            alt=""
            loading="lazy"
            className="w-full drop-shadow-[0_1.5rem_1.2rem_oklch(0_0_0/35%)]"
          />
        </div>
      ))}
    </div>
  );
}

const stories: { title: string; text: string; plate: Flavour["id"]; pieces: Piece[] }[] = [
  {
    title: "Berry bright.",
    text: "Strawberry and blueberry bring the pink and the purple: two shakes you can spot from across the room.",
    plate: "blueberry",
    pieces: [
      { flavour: "strawberry", bit: 0, className: "top-[2%] left-[6%] w-[38%] -rotate-12" },
      { flavour: "blueberry", bit: 3, className: "top-[14%] right-[2%] w-[32%] rotate-12" },
      { flavour: "strawberry", bit: 4, className: "right-[12%] bottom-[10%] w-[30%] rotate-6" },
      { flavour: "blueberry", bit: 0, className: "bottom-[22%] left-[1%] w-[21%]" },
      { flavour: "blueberry", bit: 1, className: "top-[46%] left-[38%] w-[19%]" },
    ],
  },
  {
    title: "Tropical mood.",
    text: "Golden mango and zesty green kiwi. Sunshine colours, thick swirls and a holiday in a tall glass.",
    plate: "mango",
    pieces: [
      { flavour: "mango", bit: 0, className: "top-[3%] right-[10%] w-[44%] rotate-6" },
      { flavour: "kiwi", bit: 0, className: "top-[18%] left-[3%] w-[29%] -rotate-12" },
      { flavour: "mango", bit: 1, className: "bottom-[6%] left-[14%] w-[40%] -rotate-6" },
      { flavour: "kiwi", bit: 4, className: "right-[1%] bottom-[24%] w-[29%] rotate-12" },
    ],
  },
  {
    title: "Deep and dreamy.",
    text: "Chocolate goes rich and rippled. Vanilla keeps it soft, creamy and crowned with a swirl.",
    plate: "chocolate",
    pieces: [
      { flavour: "chocolate", bit: 0, className: "top-[3%] left-[10%] w-[36%] -rotate-12" },
      { flavour: "vanilla", bit: 2, className: "top-[8%] right-[4%] w-[32%] rotate-12" },
      { flavour: "vanilla", bit: 4, className: "bottom-[5%] left-[4%] w-[33%]" },
      { flavour: "chocolate", bit: 4, className: "right-[5%] bottom-[14%] w-[36%] rotate-6" },
      { flavour: "vanilla", bit: 0, className: "top-[43%] left-[28%] w-[46%]" },
    ],
  },
];

const shelf: { label: string; flavour: Flavour["id"]; bit: number }[] = [
  { label: "Strawberry", flavour: "strawberry", bit: 1 },
  { label: "Blueberry", flavour: "blueberry", bit: 3 },
  { label: "Mango", flavour: "mango", bit: 2 },
  { label: "Kiwi", flavour: "kiwi", bit: 1 },
  { label: "Chocolate", flavour: "chocolate", bit: 2 },
  { label: "Vanilla", flavour: "vanilla", bit: 0 },
];

export function Ingredients() {
  return (
    <section
      id="ingredients"
      aria-labelledby="ingredients-title"
      className="plum-glow overflow-hidden px-5 py-24 text-cream sm:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <h2
            id="ingredients-title"
            className="font-display text-[clamp(3rem,8.5vw,7.5rem)] leading-[0.88] font-black tracking-[-0.035em]"
          >
            What makes
            <span className="block text-lilac">MELLO special?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-cream/80">
            Flavours with their own colour, their own character and a swirl on top.
          </p>
        </Reveal>

        <div className="mt-20 space-y-20 lg:space-y-8">
          {stories.map((story, i) => (
            <Reveal key={story.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <Collage plate={story.plate} pieces={story.pieces} />
              </div>
              <div className="text-center lg:text-left">
                <h3 className="font-display text-5xl leading-none font-black sm:text-6xl">{story.title}</h3>
                <p className="mx-auto mt-5 max-w-sm text-lg leading-relaxed text-cream/80 lg:mx-0">{story.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-24">
          <ul
            aria-label="Flavour ingredients"
            className="glass grid grid-cols-3 gap-y-6 rounded-[2.5rem] px-3 py-8 md:grid-cols-6"
          >
            {shelf.map((item) => (
              <li key={item.label} className="group flex flex-col items-center gap-3">
                <span className="grid h-24 w-full place-items-center">
                  <img
                    src={art(item.flavour)?.bits[item.bit]?.src}
                    alt=""
                    loading="lazy"
                    className="max-h-24 w-20 object-contain transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-115 group-hover:rotate-12"
                  />
                </span>
                <span className="font-display text-lg font-extrabold">{item.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
