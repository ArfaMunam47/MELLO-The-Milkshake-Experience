import { ArrowLeft, ArrowRight, Heart } from "lucide-react";

import { flavours, wrapIndex } from "@/lib/flavours";

type DockProps = {
  active: number;
  liked: boolean;
  onLike: () => void;
  onAdd: () => void;
  onStep: (step: 1 | -1) => void;
  onSelect: (index: number) => void;
};

const arrowClass =
  "grid size-11 shrink-0 place-items-center rounded-full transition-transform hover:scale-110 active:scale-95 lg:size-12";

export function Dock({ active, liked, onLike, onAdd, onStep, onSelect }: DockProps) {
  const flavour = flavours[active];
  const next = flavours[wrapIndex(active, 1)];
  if (!flavour || !next) return null;

  return (
    <div className="pointer-events-none absolute inset-x-3 bottom-3 z-30 flex flex-col-reverse gap-2.5 text-on-flavour sm:inset-x-5 sm:bottom-5 md:flex-row md:items-end md:justify-between [@media(max-height:500px)]:bottom-2">
      {/* Product information */}
      <section
        aria-label="Selected shake"
        className="glass glass-deep pointer-events-auto flex items-stretch gap-3 rounded-[1.6rem] p-2.5 md:w-[21rem] xl:w-[29rem] [@media(max-height:500px)]:w-[17rem]"
      >
        <dl className="hidden w-16 flex-col gap-2 xl:flex [@media(max-height:500px)]:hidden">
          {[
            ["kcal", flavour.kcal],
            ["ml", flavour.ml],
          ].map(([unit, value]) => (
            <div key={unit} className="flex flex-1 flex-col-reverse justify-center rounded-2xl bg-glass-strong px-3">
              <dt className="text-xs opacity-80">{unit}</dt>
              <dd className="text-lg leading-tight font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>

        <button
          type="button"
          onClick={() => onStep(1)}
          aria-label={`${flavour.name} shown. Go to next flavour, ${next.name}`}
          className="group relative w-20 shrink-0 overflow-hidden rounded-2xl bg-glass-strong [@media(max-height:500px)]:hidden"
        >
          <img
            key={flavour.id}
            src={flavour.cup}
            alt=""
            className="hero-rise absolute inset-x-0 top-1 mx-auto h-[calc(100%-1.5rem)] w-auto transition-[scale] group-hover:scale-110"
          />
          <span className="absolute inset-x-0 bottom-1 text-[0.65rem] font-medium">{flavour.name}</span>
        </button>

        <div key={flavour.id} className="hero-rise flex min-w-0 flex-1 flex-col justify-between gap-2 py-1">
          <div>
            <h2 className="font-display text-xl leading-tight font-extrabold">{flavour.product}</h2>
            <p className="mt-0.5 line-clamp-2 text-xs leading-snug opacity-85">{flavour.description}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onAdd}
              className="h-10 rounded-full bg-on-flavour px-5 text-sm font-semibold text-flavour-deep transition-transform hover:scale-[1.04] active:scale-95"
            >
              Add to cart
            </button>
            <button
              type="button"
              onClick={onLike}
              aria-pressed={liked}
              aria-label={`Favourite ${flavour.product}`}
              className="grid size-10 place-items-center rounded-full bg-flavour-deep text-on-flavour transition-transform hover:scale-110"
            >
              <Heart className={`size-4 ${liked ? "fill-current" : ""}`} />
            </button>
          </div>
        </div>
      </section>

      {/* Flavour controls */}
      <div className="pointer-events-auto flex items-center justify-between gap-3 md:flex-col md:items-end">
        <button
          type="button"
          aria-label="Previous flavour"
          onClick={() => onStep(-1)}
          className={`${arrowClass} glass glass-deep md:hidden`}
        >
          <ArrowLeft className="size-5" />
        </button>

        <div className="glass glass-deep flex items-center gap-2 rounded-full py-1 pr-3 pl-4">
          <span className="text-sm font-semibold tabular-nums">0{active + 1}</span>
          <div className="flex items-center">
            {flavours.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show ${item.name}`}
                aria-current={i === active}
                onClick={() => onSelect(i)}
                className="group grid h-8 place-items-center px-1"
              >
                <span
                  className={`block h-2 rounded-full bg-on-flavour transition-all duration-500 ${i === active ? "w-6" : "w-2 opacity-45 group-hover:opacity-100"}`}
                />
              </button>
            ))}
          </div>
          <span className="text-sm opacity-70 tabular-nums">06</span>
        </div>

        <div className="hidden gap-2.5 md:flex">
          <button type="button" aria-label="Previous flavour" onClick={() => onStep(-1)} className={`${arrowClass} glass glass-deep`}>
            <ArrowLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next flavour"
            onClick={() => onStep(1)}
            className={`${arrowClass} bg-flavour-deep`}
          >
            <ArrowRight className="size-5" />
          </button>
        </div>

        <button
          type="button"
          aria-label="Next flavour"
          onClick={() => onStep(1)}
          className={`${arrowClass} bg-flavour-deep md:hidden`}
        >
          <ArrowRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
