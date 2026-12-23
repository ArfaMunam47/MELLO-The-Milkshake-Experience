import type { CSSProperties } from "react";

import { flavours } from "@/lib/flavours";

export type LayerState = "active" | "leaving" | "idle";

/** Every flavour's artwork stays mounted; `stateOf` decides what is on stage. */
export function Stage({ stateOf }: { stateOf: (index: number) => LayerState }) {
  return (
    <>
      {flavours.map((flavour, i) => (
        <div
          key={flavour.id}
          aria-hidden="true"
          className={`hero-bg absolute inset-0 flavour-${flavour.id} ${stateOf(i) === "active" ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      {/* Giant flavour name, behind the glass */}
      {flavours.map((flavour, i) => {
        const state = stateOf(i);
        const Tag = state === "active" ? "h1" : "div";
        return (
          <div
            key={flavour.id}
            data-motion="title"
            data-state={state}
            aria-hidden={state !== "active"}
            className={`pointer-events-none absolute inset-x-0 top-(--title-top) z-10 flex h-0 items-center justify-center flavour-${flavour.id}`}
          >
            <Tag
              className="hero-title font-display leading-none font-black tracking-[-0.035em] whitespace-nowrap select-none"
              style={{ "--em": flavour.em } as CSSProperties}
            >
              {flavour.name}
            </Tag>
          </div>
        );
      })}

      {/* Liquid splash along the floor */}
      {flavours.map((flavour, i) => (
        <div
          key={flavour.id}
          data-motion="wave"
          data-state={stateOf(i)}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[36svh] origin-bottom portrait:h-[30svh]"
        >
          <img
            src={flavour.wave}
            alt=""
            fetchPriority={i === 0 ? "high" : "low"}
            className="hero-wave h-full w-full object-cover"
          />
        </div>
      ))}

      {/* The hero glass */}
      {flavours.map((flavour, i) => {
        const state = stateOf(i);
        return (
          <div
            key={flavour.id}
            data-motion="cup"
            data-state={state}
            className={`pointer-events-none absolute inset-x-0 bottom-(--cup-bottom) z-20 flex h-(--cup-h) justify-center flavour-${flavour.id}`}
          >
            <div className="hero-parallax h-full" style={{ "--depth": 12 } as CSSProperties}>
              <img
                src={flavour.cup}
                alt={state === "active" ? `${flavour.name} milkshake in a tall glass` : ""}
                fetchPriority={i === 0 ? "high" : "low"}
                className="hero-float h-full w-auto max-w-none drop-shadow-[0_2.5rem_2.5rem_color-mix(in_oklab,var(--f-deep)_55%,transparent)]"
                style={{ "--i": 0 } as CSSProperties}
              />
            </div>
          </div>
        );
      })}

      {/* Floating ingredients */}
      {flavours.map((flavour, i) =>
        flavour.bits.map((bit, n) => (
          <div
            key={`${flavour.id}-${n}`}
            className={`hero-bit pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 ${bit.front ? "z-[25]" : "z-[18]"}`}
            style={{ "--x": bit.x, "--y": bit.y, "--s": bit.s } as CSSProperties}
          >
            <div data-motion="bit" data-state={stateOf(i)} style={{ "--i": n } as CSSProperties}>
              <div className="hero-parallax" style={{ "--depth": bit.depth } as CSSProperties}>
                <div className="hero-float">
                  <img
                    src={bit.src}
                    alt=""
                    fetchPriority={i === 0 ? "auto" : "low"}
                    className="w-full drop-shadow-[0_1.5rem_1.2rem_oklch(0_0_0/30%)]"
                    style={{
                      rotate: `${bit.rotate}deg`,
                      ...(bit.blur ? { filter: `blur(${bit.blur}px)` } : {}),
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )),
      )}
    </>
  );
}
