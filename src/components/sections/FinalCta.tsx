import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";

import { Reveal } from "@/components/sections/Reveal";
import { flavours } from "@/lib/flavours";
import { scrollToSection } from "@/lib/scroll";

/** [flavour, ingredient, position] */
const floating = [
  [2, 0, "top-[4%] left-[0%] w-[26%] -rotate-12"],
  [3, 0, "top-[10%] right-[4%] w-[19%] rotate-12"],
  [1, 3, "bottom-[16%] left-[2%] w-[27%] rotate-6"],
  [4, 4, "right-[0%] bottom-[24%] w-[25%] -rotate-6"],
  [0, 4, "top-[40%] right-[8%] w-[17%] rotate-12"],
] as const;

export function FinalCta() {
  const hero = flavours[0];
  if (!hero) return null;

  return (
    <section
      id="try"
      aria-labelledby="try-title"
      className="cta-stage relative flex min-h-svh items-center overflow-hidden px-5 py-24 text-cream sm:px-10"
    >
      <img
        src={hero.wave}
        alt=""
        loading="lazy"
        className="pointer-events-none absolute inset-x-0 bottom-0 hero-wave h-28 w-full object-cover opacity-90 sm:h-44"
      />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <Reveal className="text-center lg:text-left">
          <h2
            id="try-title"
            className="font-display text-[clamp(2.9rem,7.6vw,6.75rem)] leading-[0.9] font-black tracking-[-0.035em] uppercase"
          >
            Your next <span className="text-blush">favourite shake</span> is waiting.
          </h2>
          <p className="mx-auto mt-7 max-w-md text-lg leading-relaxed lg:mx-0 lg:text-xl">
            Six irresistible flavours. One unforgettable MELLO experience.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection("shakes")}
            className="group mt-9 inline-flex h-16 items-center gap-5 rounded-full bg-cream pr-2 pl-8 font-semibold tracking-wide text-plum-deep uppercase shadow-2xl transition-transform hover:scale-[1.05] active:scale-95"
          >
            Explore our shakes
            <span className="grid size-12 place-items-center rounded-full bg-plum-deep text-cream">
              <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" />
            </span>
          </button>
        </Reveal>

        <Reveal className="relative mx-auto aspect-[4/5] w-full max-w-md">
          <div aria-hidden="true" className="story-blob absolute inset-[8%] bg-cream/15" />
          <img
            src={hero.cup}
            alt={`${hero.product} milkshake`}
            loading="lazy"
            className="absolute top-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 rotate-8 drop-shadow-[0_3rem_2.5rem_oklch(0.15_0.06_308/65%)]"
          />
          {floating.map(([f, b, position], i) => {
            const bit = flavours[f]?.bits[b];
            if (!bit) return null;
            return (
              <div key={bit.src} className={`hero-float absolute ${position}`} style={{ "--i": i } as CSSProperties}>
                <img src={bit.src} alt="" loading="lazy" className="w-full drop-shadow-[0_1.5rem_1.2rem_oklch(0_0_0/35%)]" />
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
