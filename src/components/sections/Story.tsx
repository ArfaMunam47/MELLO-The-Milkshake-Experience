import type { CSSProperties } from "react";

import { Reveal } from "@/components/sections/Reveal";
import { flavours } from "@/lib/flavours";

const mottos = [
  ["Shake it up", "Milkshakes should look as fun as they taste."],
  ["Pick your colour", "Six flavours, so every mood has a match."],
  ["Sip slowly", "Thick, swirly and made for taking your time."],
] as const;

export function Story() {
  const [strawberry, blueberry, mango] = flavours;
  const lineUp = [
    { flavour: strawberry, className: "left-[5%] bottom-[14%] h-[56%] -rotate-9" },
    { flavour: mango, className: "right-[5%] bottom-[14%] h-[56%] rotate-9" },
    { flavour: blueberry, className: "left-1/2 bottom-[9%] h-[76%] -translate-x-1/2" },
  ];

  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="grid overflow-hidden bg-blush text-plum-deep outline-none lg:min-h-svh lg:grid-cols-2"
    >
      {/* Product photograph side */}
      <div className="story-stage relative min-h-[30rem] overflow-hidden sm:min-h-[38rem] lg:min-h-full lg:rounded-r-[45%_50%]">
        <div aria-hidden="true" className="story-blob absolute top-[12%] left-[12%] aspect-square w-[76%] bg-cream/15" />
        <div className="absolute inset-x-0 top-1/2 mx-auto h-[30rem] max-w-[36rem] -translate-y-1/2 sm:h-[36rem]">
          <div aria-hidden="true" className="absolute inset-x-[8%] bottom-[5%] h-[10%] rounded-[50%] bg-plum-deep/45 blur-xl" />
          {lineUp.map(
            ({ flavour, className }) =>
              flavour && (
                <img
                  key={flavour.id}
                  src={flavour.cup}
                  alt={`${flavour.product} milkshake`}
                  loading="lazy"
                  className={`absolute w-auto max-w-none drop-shadow-[0_2rem_1.5rem_oklch(0_0_0/30%)] ${className}`}
                />
              ),
          )}
          {[strawberry?.bits[0], blueberry?.bits[3], mango?.bits[2]].map(
            (bit, i) =>
              bit && (
                <div
                  key={bit.src}
                  className={`hero-float absolute w-[18%] ${["top-[10%] left-[10%]", "top-[2%] right-[14%]", "right-[3%] bottom-[5%]"][i]}`}
                  style={{ "--i": i } as CSSProperties}
                >
                  <img src={bit.src} alt="" loading="lazy" className="w-full drop-shadow-xl" />
                </div>
              ),
          )}
        </div>
      </div>

      <div className="flex items-center px-5 py-20 sm:px-12 lg:py-28">
        <Reveal className="mx-auto max-w-xl">
          <p className="text-sm font-semibold tracking-[0.2em] text-plum uppercase">Our Story</p>
          <h2
            id="story-title"
            className="mt-4 font-display text-[clamp(3.25rem,6.5vw,6rem)] leading-[0.88] font-black tracking-[-0.035em]"
          >
            Made for the <span className="text-plum">happy sip.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed">
            MELLO is a modern milkshake brand with a soft heart and a loud palette. We like big flavour, bold colour
            and a little bit of play in every glass.
          </p>
          <ol className="mt-10 divide-y-2 divide-plum-deep/10">
            {mottos.map(([title, text], i) => (
              <li key={title} className="group flex items-baseline gap-5 py-4">
                <span className="font-display text-xl font-black text-candy tabular-nums">0{i + 1}</span>
                <div className="transition-transform duration-300 group-hover:translate-x-2">
                  <h3 className="font-display text-2xl font-black">{title}</h3>
                  <p className="text-plum-deep/75">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
