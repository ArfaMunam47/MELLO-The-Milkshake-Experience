import type { CSSProperties } from "react";

import { Reveal } from "@/components/sections/Reveal";
import { flavours, formatPrice, type Flavour } from "@/lib/flavours";

/** Poster-style slices: each band's top edge is cut on a slant, alternating direction. */
const slices: { id: Flavour["id"]; flip: boolean; edge: string }[] = [
  { id: "kiwi", flip: false, edge: "" },
  { id: "strawberry", flip: true, edge: "slice-rise" },
  { id: "mango", flip: false, edge: "slice-fall" },
];

function Slice({ flavour, flip, edge }: { flavour: Flavour; flip: boolean; edge: string }) {
  const [first, , , , last] = flavour.bits;

  return (
    <li className={`relative flavour-${flavour.id}`}>
      <div aria-hidden="true" className={`slice-bg absolute inset-x-0 bottom-0 ${edge || "top-0"}`} />

      <div className="relative mx-auto grid h-[21rem] max-w-5xl grid-cols-2 sm:h-[28rem] lg:h-[32rem]">
        <Reveal className={`relative ${flip ? "order-2" : ""}`}>
          <span
            aria-hidden="true"
            className="straw absolute top-[-6%] left-[55%] h-[45%] w-3 rotate-12 rounded-full sm:w-4"
          />
          <img
            src={flavour.cup}
            alt={`${flavour.product} milkshake`}
            loading="lazy"
            className="absolute bottom-[5%] left-1/2 h-[102%] w-auto max-w-none -translate-x-1/2 drop-shadow-[0_2rem_1.8rem_oklch(0_0_0/40%)]"
          />
          {first && (
            <div className="hero-float absolute bottom-[14%] left-[4%] w-[30%] max-w-32" style={{ "--i": 1 } as CSSProperties}>
              <img src={first.src} alt="" loading="lazy" className="w-full drop-shadow-xl" />
            </div>
          )}
          {last && (
            <div className="hero-float absolute right-[2%] bottom-[5%] w-[36%] max-w-40" style={{ "--i": 3 } as CSSProperties}>
              <img src={last.src} alt="" loading="lazy" className="w-full drop-shadow-xl" />
            </div>
          )}
        </Reveal>

        <Reveal className="relative flex flex-col items-center justify-center px-2 text-center text-on-flavour">
          {/* Giant soft swirl behind the price */}
          <div aria-hidden="true" className="absolute top-[12%] h-[52%] w-[80%] overflow-hidden opacity-35 blur-[3px]">
            <img src={flavour.cup} alt="" loading="lazy" className="mx-auto w-[125%] max-w-none -translate-x-[10%]" />
          </div>
          <p className="relative text-xs font-semibold tracking-[0.3em] uppercase sm:text-sm">Milk shake</p>
          <h3 className="relative font-display text-[clamp(2rem,7vw,5.5rem)] leading-none font-black tracking-[-0.03em] drop-shadow-lg">
            {flavour.name}
          </h3>
          <p className="relative mt-4 flex items-center gap-2 font-display font-black tabular-nums">
            <span className="text-lg sm:text-2xl">$</span>
            <span className="rounded-2xl border-[3px] border-on-flavour px-3 py-1 text-4xl sm:px-5 sm:text-6xl">
              {formatPrice(flavour.price).replace("$", "")}
            </span>
          </p>
        </Reveal>
      </div>
    </li>
  );
}

export function Spotlight() {
  return (
    <section id="spotlight" aria-labelledby="spotlight-title" className="overflow-hidden">
      <div className="slice-bg flavour-kiwi px-5 pt-20 pb-14 text-center text-on-flavour sm:pt-28 sm:pb-20">
        <h2
          id="spotlight-title"
          className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] font-black tracking-[-0.035em]"
        >
          Three flavours.
          <span className="block text-cream/80">One big mood.</span>
        </h2>
      </div>
      <ul>
        {slices.map((slice) => {
          const flavour = flavours.find((item) => item.id === slice.id);
          return flavour && <Slice key={slice.id} flavour={flavour} flip={slice.flip} edge={slice.edge} />;
        })}
      </ul>
    </section>
  );
}
