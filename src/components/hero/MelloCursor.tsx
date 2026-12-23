import { useEffect, useRef } from "react";

const INTERACTIVE =
  'a[href], button:not(:disabled), [role="button"], [role^="menuitem"], input, select, textarea, label';

/** Decorative MELLO cursor for mouse users. Touch input keeps the system behaviour. */
export function MelloCursor() {
  const pointer = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = pointer.current;
    const glow = trail.current;
    if (!dot || !glow || !window.matchMedia("(any-pointer: fine)").matches) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let x = 0;
    let y = 0;
    let trailX = 0;
    let trailY = 0;
    let frame = 0;
    let visible = false;

    // The glow eases towards the mouse; the cursor itself never lags, so clicks stay precise.
    const follow = () => {
      const ease = still.matches ? 1 : 0.2;
      trailX += (x - trailX) * ease;
      trailY += (y - trailY) * ease;
      glow.style.translate = `${trailX}px ${trailY}px`;
      frame = Math.abs(x - trailX) + Math.abs(y - trailY) > 0.2 ? requestAnimationFrame(follow) : 0;
    };

    const hide = () => {
      visible = false;
      root.classList.remove("mello-cursor-on", "mello-cursor-hover", "mello-cursor-press");
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        hide();
        return;
      }
      x = event.clientX;
      y = event.clientY;
      if (!visible) {
        visible = true;
        trailX = x;
        trailY = y;
        root.classList.add("mello-cursor-on");
      }
      dot.style.translate = `${x}px ${y}px`;
      root.classList.toggle(
        "mello-cursor-hover",
        event.target instanceof Element && event.target.closest(INTERACTIVE) !== null,
      );
      if (!frame) frame = requestAnimationFrame(follow);
    };

    const down = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") hide();
      else root.classList.add("mello-cursor-press");
    };
    const up = () => root.classList.remove("mello-cursor-press");
    const out = (event: PointerEvent) => {
      if (!event.relatedTarget) hide();
    };

    const options = { capture: true, passive: true };
    window.addEventListener("pointermove", move, options);
    window.addEventListener("pointerover", move, options);
    window.addEventListener("pointerdown", down, options);
    window.addEventListener("pointerup", up, options);
    window.addEventListener("pointerout", out, options);
    window.addEventListener("blur", hide);
    return () => {
      window.removeEventListener("pointermove", move, options);
      window.removeEventListener("pointerover", move, options);
      window.removeEventListener("pointerdown", down, options);
      window.removeEventListener("pointerup", up, options);
      window.removeEventListener("pointerout", out, options);
      window.removeEventListener("blur", hide);
      cancelAnimationFrame(frame);
      hide();
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={trail} className="mello-cursor-trail" />
      <div ref={pointer} className="mello-cursor">
        <div className="mello-cursor-core">
          <span className="mello-cursor-mark">
            <svg viewBox="0 0 40 52" className="h-3.5 w-auto fill-current">
              <path d="M22 0c1 7-9 8-9 15C6 16 2 20 2 25h36c0-5-4-9-10-10 4-5 1-12-6-15ZM5 29l4 19c.5 2 2 4 4 4h14c2 0 3.500-2 4-4l4-19Z" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}
