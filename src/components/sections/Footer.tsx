import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { toast } from "sonner";

import { scrollToSection } from "@/lib/scroll";

const links = [
  ["Home", "home"],
  ["Shake Menu", "shakes"],
  ["Our Story", "story"],
  ["Contact", "contact"],
] as const;

const socials = [
  ["Instagram", Instagram],
  ["Facebook", Facebook],
  ["X", Twitter],
  ["YouTube", Youtube],
] as const;

export function Footer() {
  return (
    <footer id="contact" className="overflow-hidden bg-plum-deep px-5 pt-20 font-sans text-cream outline-none sm:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.5fr_1fr_1.2fr]">
        <div>
          <p className="flex items-center gap-2.5 font-display text-3xl font-black tracking-[0.04em]">
            <svg viewBox="0 0 40 52" className="h-9 w-auto fill-current" aria-hidden="true">
              <path d="M22 0c1 7-9 8-9 15C6 16 2 20 2 25h36c0-5-4-9-10-10 4-5 1-12-6-15ZM5 29l4 19c.5 2 2 4 4 4h14c2 0 3.500-2 4-4l4-19Z" />
            </svg>
            MELLO
          </p>
          <p className="mt-4 max-w-xs leading-relaxed text-cream/75">
            A milkshake brand with six flavours, loud colours and a soft heart.
          </p>
          <ul className="mt-7 flex gap-3">
            {socials.map(([name, Icon]) => (
              <li key={name}>
                <button
                  type="button"
                  aria-label={name}
                  onClick={() => toast(`Our ${name} page is coming soon.`)}
                  className="grid size-11 place-items-center rounded-full border border-cream/25 transition-[translate,background-color,color] hover:-translate-y-1 hover:bg-cream hover:text-plum-deep"
                >
                  <Icon className="size-5" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-xl font-black text-lilac">Explore</h2>
          <ul className="mt-4 space-y-3">
            {links.map(([label, id]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(id);
                  }}
                  className="text-cream/80 underline-offset-4 transition-colors hover:text-cream hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-xl font-black text-lilac">Say hello</h2>
          <dl className="mt-4 space-y-3">
            {[
              ["Email", "Your email address here"],
              ["Phone", "Your phone number here"],
              ["Visit", "Your shop address here"],
            ].map(([term, value]) => (
              <div key={term}>
                <dt className="text-sm text-cream/55">{term}</dt>
                <dd className="text-cream/85">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <p className="mx-auto mt-16 max-w-6xl border-t border-cream/15 pt-6 text-sm text-cream/60">
        © {new Date().getFullYear()} MELLO. All rights reserved.
      </p>
      <p
        aria-hidden="true"
        className="mt-2 -mb-[0.22em] text-center font-display text-[24vw] leading-none font-black text-cream/10 select-none"
      >
        MELLO
      </p>
    </footer>
  );
}
