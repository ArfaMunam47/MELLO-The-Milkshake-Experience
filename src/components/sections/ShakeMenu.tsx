import { Plus } from "lucide-react";
import type { CSSProperties } from "react";

import { Reveal } from "@/components/sections/Reveal";
import { flavours, formatPrice, type Flavour } from "@/lib/flavours";

function Shake({ flavour, index, onAdd }: { flavour: Flavour; index: number; onAdd: () => void }) {
  const [first, , , , last] = flavour.bits;

  return (
    <article className={`group flex h-full flex-col flavour-${flavour.id}`}>
      <div className="relative aspect-[4/5]">
        {/* Coloured arch the glass bursts out of */}
        <div className="flavour-arch absolute inset-x-[4%] top-[14%] bottom-0 overflow-hidden rounded-[50%_50%_2.5rem_2.5rem/40%_40%_2.5rem_2.5rem] @container transition-transform duration-500 group-hover:scale-[1.02]">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-[34%] text-center font-display leading-none font-black tracking-[-0.04em] whitespace-nowrap text-flavour-ink opacity-55"
            style={{ fontSize: `min(5.5rem, ${(90 / flavour.em).toFixed(1)}cqw)` }}
          >
            {flavour.name}
          </span>
        </div>
        <span className="absolute top-[14%] left-0 font-display text-2xl font-black text-plum tabular-nums">
          0{index + 1}
        </span>
        <img
          src={flavour.cup}
          alt={`${flavour.product} milkshake`}
          loading="lazy"
          className="absolute bottom-[5%] left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 drop-shadow-[0_1.8rem_1.5rem_color-mix(in_oklab,var(--f-deep)_55%,transparent)] transition-[translate,rotate] duration-500 group-hover:-translate-y-3 group-hover:rotate-3"
        />
        {first && (
          <img
            src={first.src}
            alt=""
            loading="lazy"
            className="absolute top-[36%] left-[3%] w-[22%] -rotate-12 drop-shadow-lg transition-[translate,rotate] duration-500 group-hover:-translate-x-3 group-hover:-translate-y-4 group-hover:-rotate-45"
          />
        )}
        {last && (
          <img
            src={last.src}
            alt=""
            loading="lazy"
            className="absolute right-[1%] bottom-[10%] w-[30%] rotate-12 drop-shadow-xl transition-[translate,rotate] duration-500 group-hover:translate-x-3 group-hover:translate-y-2 group-hover:rotate-45"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pt-6">
        <div className="flex items-baseline justify-between gap-4 border-b-2 border-plum-deep/15 pb-3">
          <h3 className="font-display text-3xl leading-tight font-black">{flavour.product}</h3>
          <p className="font-display text-2xl font-extrabold text-plum tabular-nums">
            {formatPrice(flavour.price)}
          </p>
        </div>
        <p className="mt-3 flex-1 leading-relaxed text-plum-deep/75">{flavour.blurb}</p>
        <button
          type="button"
          onClick={onAdd}
          aria-label={`Add ${flavour.product} to cart`}
          style={{ "--i": index } as CSSProperties}
          className="mt-5 flex h-12 items-center gap-4 self-start rounded-full bg-plum-deep pr-1.5 pl-6 text-sm font-semibold text-cream transition-transform hover:scale-[1.04] active:scale-95"
        >
          Add to Cart
          <span className="flavour-arch grid size-9 place-items-center rounded-full">
            <Plus className="size-4" />
          </span>
        </button>
      </div>
    </article>
  );
}

export function ShakeMenu({ onAdd }: { onAdd: (product: string) => void }) {
  return (
    <section
      id="shakes"
      aria-labelledby="shakes-title"
      className="overflow-hidden bg-cream px-5 py-24 text-plum-deep outline-none sm:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2
            id="shakes-title"
            className="font-display text-[clamp(4rem,13vw,10.5rem)] leading-[0.82] font-black tracking-[-0.04em]"
          >
            The Shake
            <span className="block text-plum">Menu</span>
          </h2>
          <p className="max-w-xs text-lg leading-relaxed md:pb-4">
            Six flavours, six moods. Pick the colour that feels like today.
          </p>
        </Reveal>

        <ul className="mt-16 grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:pb-16">
          {flavours.map((flavour, index) => (
            <li key={flavour.id} className="mx-auto w-full max-w-sm lg:[&:nth-child(3n+2)]:translate-y-16">
              <Reveal className="h-full">
                <Shake flavour={flavour} index={index} onAdd={() => onAdd(flavour.product)} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
