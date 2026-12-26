import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";

import { Dock } from "@/components/hero/Dock";
import { MelloCursor } from "@/components/hero/MelloCursor";
import { Navbar } from "@/components/hero/Navbar";
import { Stage, type LayerState } from "@/components/hero/Stage";
import { flavours, wrapIndex } from "@/lib/flavours";

type Slide = { active: number; previous: number | null; dir: 1 | -1 };

export function MelloHero({
  cartCount,
  onAdd,
}: {
  cartCount: number;
  onAdd: (product: string) => void;
}) {
  const [slide, setSlide] = useState<Slide>({ active: 0, previous: null, dir: 1 });
  const [liked, setLiked] = useState<string[]>([]);
  const root = useRef<HTMLElement>(null);
  const swipeStart = useRef<number | null>(null);

  const step = useCallback((by: 1 | -1) => {
    setSlide((s) => ({ active: wrapIndex(s.active, by), previous: s.active, dir: by }));
  }, []);

  const select = useCallback((index: number) => {
    setSlide((s) =>
      index === s.active ? s : { active: index, previous: s.active, dir: index > s.active ? 1 : -1 },
    );
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      // Open menus use the arrow keys themselves.
      if (event.defaultPrevented || (event.target as Element).closest('[role="menu"]')) return;
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  // Mouse movement tilts the scene: nearer pieces travel further.
  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    root.current?.style.setProperty("--mx", String(event.clientX / window.innerWidth - 0.5));
    root.current?.style.setProperty("--my", String(event.clientY / window.innerHeight - 0.5));
  };

  const stateOf = (index: number): LayerState =>
    index === slide.active ? "active" : index === slide.previous ? "leaving" : "idle";

  const flavour = flavours[slide.active];
  if (!flavour) return null;

  return (
    <section
      id="home"
      aria-label="MELLO flavours"
      ref={root}
      className={`hero relative h-svh w-full touch-pan-y touch-pinch-zoom overflow-hidden font-sans text-on-flavour flavour-${flavour.id}`}
      style={{ "--dir": slide.dir } as CSSProperties}
      onPointerMove={onPointerMove}
      onPointerDown={(event) => {
        swipeStart.current = event.pointerType === "mouse" ? null : event.clientX;
      }}
      onPointerUp={(event) => {
        const start = swipeStart.current;
        swipeStart.current = null;
        if (start !== null && Math.abs(event.clientX - start) > 50) step(event.clientX < start ? 1 : -1);
      }}
    >
      <Stage stateOf={stateOf} />

      <ul
        key={flavour.id}
        aria-label="Flavour notes"
        className="hero-rise absolute top-[19%] right-[5%] z-[12] hidden gap-2 lg:flex [@media(max-height:500px)]:hidden"
      >
        {flavour.tags.map((tag) => (
          <li key={tag} className="glass rounded-full px-5 py-2 text-sm font-medium">
            {tag}
          </li>
        ))}
      </ul>

      {/* Rotating seal at the foot of the glass */}
      <div
        aria-hidden="true"
        className="hero-seal pointer-events-none absolute bottom-7 left-[calc(50%+12svh)] z-[28] hidden size-28 place-items-center rounded-full text-on-flavour md:grid lg:bottom-8 lg:left-[calc(50%+12.5svh)] lg:size-[7.25rem] [@media(max-height:420px)]:hidden"
      >
        <svg viewBox="0 0 100 100" className="hero-spin absolute inset-0 size-full fill-current">
          <path id="seal" fill="none" d="M50 50m-39 0a39 39 0 1 1 78 0a39 39 0 1 1-78 0" />
          <text className="text-[8.2px] font-bold tracking-[0.16em] uppercase">
            <textPath href="#seal" textLength="242" lengthAdjust="spacing">
              Real ingredients • Blended fresh •
            </textPath>
          </text>
        </svg>
        <span className="relative font-display text-xl font-black tracking-[-0.02em] lg:text-[1.4rem]">
          100%
        </span>
      </div>

      <Navbar cartCount={cartCount} onSelect={select} />
      <Dock
        active={slide.active}
        liked={liked.includes(flavour.id)}
        onLike={() =>
          setLiked((ids) =>
            ids.includes(flavour.id) ? ids.filter((id) => id !== flavour.id) : [...ids, flavour.id],
          )
        }
        onAdd={() => onAdd(flavour.product)}
        onStep={step}
        onSelect={select}
      />
      <MelloCursor />
    </section>
  );
}
