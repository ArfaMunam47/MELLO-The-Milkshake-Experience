import { ArrowLeft, ArrowUpRight, Check, Copy, Minus, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { MelloCursor } from "@/components/hero/MelloCursor";
import { Reveal } from "@/components/sections/Reveal";
import { flavours, formatPrice } from "@/lib/flavours";

type OrderShake = {
  id: string;
  name: string;
  description: string;
  src: string;
  alt: string;
  /** Sample price from src/lib/flavours.ts when present; null when not defined in project data. */
  unitPrice: number | null;
  /** Flavour display accent harmonised with MELLO's plum, blush, and cream palette. */
  accent: string;
  /** Soft pastel halo behind the isolated transparent 3D glass. */
  tint: string;
};

const catalogById = new Map(flavours.map((item) => [item.id, item]));

function catalogPrice(id: string): number | null {
  return catalogById.get(id as (typeof flavours)[number]["id"])?.price ?? null;
}

const ORDER_SHAKES: OrderShake[] = [
  {
    id: "vanilla",
    name: "Vanilla",
    description: "Velvety ivory bean cream crowned with a soft whipped swirl.",
    src: "/assets/flavours/vanilla-cup.webp",
    alt: "Vanilla milkshake in a tall stemmed glass with whipped cream",
    unitPrice: catalogPrice("vanilla"),
    accent: "#8E6320",
    tint: "#F4E4C3",
  },
  {
    id: "strawberry",
    name: "Strawberry",
    description: "Sun-ripened berries blended into silky blush-pink cream.",
    src: "/assets/flavours/strawberry-cup.webp",
    alt: "Strawberry milkshake in a tall stemmed glass with a pink swirl",
    unitPrice: catalogPrice("strawberry"),
    accent: "#A82848",
    tint: "#FAD3DB",
  },
  {
    id: "blueberry",
    name: "Blueberry",
    description: "Wild violet berries folded thick into a velvety purple shake.",
    src: "/assets/flavours/blueberry-cup.webp",
    alt: "Blueberry milkshake in a tall stemmed glass with purple swirl",
    unitPrice: catalogPrice("blueberry"),
    accent: "#592D94",
    tint: "#E3D3F7",
  },
  {
    id: "butterscotch",
    name: "Butterscotch",
    description: "Golden caramel swirled lushly with crisp buttery toffee.",
    src: "/assets/shake-edit/butterscotch.png",
    alt: "Butterscotch milkshake topped with whipped cream, caramel drizzle and toffee chunks",
    unitPrice: null,
    accent: "#945012",
    tint: "#F6DEC0",
  },
  {
    id: "black-currant",
    name: "Black Currant",
    description: "Rich plum-violet berry layered with dark reduction drizzle.",
    src: "/assets/shake-edit/black-currant.png",
    alt: "Black currant milkshake with deep purple berry sauce, whipped cream and fresh currants",
    unitPrice: null,
    accent: "#6C1D78",
    tint: "#E8CDE9",
  },
  {
    id: "orange",
    name: "Orange",
    description: "Bright creamy citrus lifted with fresh zest and sweet slice.",
    src: "/assets/shake-edit/orange.png",
    alt: "Orange cream milkshake garnished with whipped cream, citrus zest and an orange slice",
    unitPrice: null,
    accent: "#AE4D0E",
    tint: "#FCE0C0",
  },
  {
    id: "kitkat",
    name: "KitKat",
    description: "Thick milk chocolate topped with crisp wafer fingers.",
    src: "/assets/shake-edit/kitkat.png",
    alt: "KitKat chocolate milkshake topped with whipped cream, chocolate drizzle and wafer fingers",
    unitPrice: null,
    accent: "#6C361D",
    tint: "#EBD5C8",
  },
  {
    id: "oreo",
    name: "Oreo",
    description: "Cookies and cream finished with dark fudge drip and crumb.",
    src: "/assets/shake-edit/oreo.png",
    alt: "Oreo cookies and cream milkshake with dark chocolate drip, cookie crumbs and whole cookie",
    unitPrice: null,
    accent: "#382E3B",
    tint: "#DFD7E2",
  },
  {
    id: "chocolate",
    name: "Chocolate",
    description: "Deep cocoa and milk chocolate rippled thick and indulgent.",
    src: "/assets/flavours/chocolate-cup.webp",
    alt: "Chocolate milkshake in a tall stemmed glass with dark cocoa ripples",
    unitPrice: catalogPrice("chocolate"),
    accent: "#512516",
    tint: "#E4CCC0",
  },
];

type ShakeSize = {
  id: "regular" | "large";
  label: string;
  volume: string;
};

const SIZES: ShakeSize[] = [
  { id: "regular", label: "Regular", volume: "250 ml" },
  { id: "large", label: "Large", volume: "400 ml" },
];

type ExtraOption = {
  id: string;
  label: string;
};

const EXTRAS: ExtraOption[] = [
  { id: "whipped-cream", label: "Extra whipped cream" },
  { id: "chocolate-drizzle", label: "Chocolate drizzle" },
  { id: "caramel-drizzle", label: "Caramel drizzle" },
  { id: "cookie-crumble", label: "Cookie crumble" },
  { id: "wafer-stick", label: "Crispy wafer stick" },
  { id: "berry-topping", label: "Fresh berry topping" },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function OrderPage() {
  const [selectedId, setSelectedId] = useState<string>("strawberry");
  const [sizeId, setSizeId] = useState<ShakeSize["id"]>("regular");
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [quantity, setQuantity] = useState<number>(1);
  const [confirmationOpen, setConfirmationOpen] = useState<boolean>(false);

  const selectedShake = ORDER_SHAKES.find((item) => item.id === selectedId) ?? null;
  const selectedSize = SIZES.find((item) => item.id === sizeId) ?? SIZES[0]!;
  const extraLabels = EXTRAS.filter((item) => selectedExtras.includes(item.id)).map(
    (item) => item.label,
  );
  const unitPrice = selectedShake?.unitPrice ?? null;
  const totalPrice = unitPrice !== null ? unitPrice * quantity : null;

  useEffect(() => {
    if (!confirmationOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setConfirmationOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [confirmationOpen]);

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleLetsOrder = () => {
    if (!selectedShake) {
      toast("Please choose a flavour first.");
      scrollToSection("pick-your-happy");
      return;
    }
    setConfirmationOpen(true);
  };

  const buildOrderSummary = () => {
    if (!selectedShake) return "";
    return [
      "MELLO Order Creation",
      `Flavour: ${selectedShake.name}`,
      `Size: ${selectedSize.label} (${selectedSize.volume})`,
      `Extras: ${extraLabels.length > 0 ? extraLabels.join(", ") : "None"}`,
      `Quantity: ${quantity}`,
      `Unit price: ${unitPrice !== null ? formatPrice(unitPrice) : "Confirmed at counter"}`,
      `Total price: ${totalPrice !== null ? formatPrice(totalPrice) : "Confirmed at counter"}`,
    ].join("\n");
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderSummary());
      toast("Order summary copied.");
    } catch {
      toast("Could not copy automatically. Please screenshot your summary.");
    }
  };

  const activeShake = selectedShake ?? ORDER_SHAKES[1]!;

  return (
    <div className="min-h-svh overflow-x-clip bg-cream font-sans text-plum-deep">
      <MelloCursor />

      {/* Minimal fixed boutique header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-cream/10 bg-plum-deep/92 text-cream backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.5rem] sm:px-10">
          <a
            href="/"
            className="flex items-center gap-2 font-display text-xl font-black tracking-[0.04em] transition-opacity hover:opacity-85 sm:text-2xl"
          >
            <svg viewBox="0 0 40 52" className="h-6 w-auto fill-current sm:h-7" aria-hidden="true">
              <path d="M22 0c1 7-9 8-9 15C6 16 2 20 2 25h36c0-5-4-9-10-10 4-5 1-12-6-15ZM5 29l4 19c.5 2 2 4 4 4h14c2 0 3.500-2 4-4l4-19Z" />
            </svg>
            MELLO
          </a>

          <nav aria-label="Order sections" className="hidden items-center gap-7 md:flex">
            <button
              type="button"
              onClick={() => scrollToSection("pick-your-happy")}
              className="text-sm font-medium text-cream/80 transition-colors hover:text-cream"
            >
              Flavours
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("make-it-yours")}
              className="text-sm font-medium text-cream/80 transition-colors hover:text-cream"
            >
              Customise
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("your-mello-creation")}
              className="text-sm font-medium text-cream/80 transition-colors hover:text-cream"
            >
              Summary
            </button>
          </nav>

          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-cream/85 transition-colors hover:text-blush"
          >
            <ArrowLeft className="size-4" />
            <span>Home</span>
          </a>
        </div>
      </header>

      <main>
        {/* ---------- 1. Editorial Hero ---------- */}
        <section
          aria-labelledby="order-hero-title"
          className="relative overflow-hidden bg-plum-deep pt-28 pb-24 text-cream sm:pt-36 sm:pb-28 lg:min-h-[86svh] lg:pt-40 lg:pb-32"
        >
          {/* Single subtle warm studio glow behind the featured glass */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-[8%] h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-blush/18 blur-[120px] sm:h-[36rem] sm:w-[36rem]"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            <div className="text-center lg:text-left">
              <p className="font-sans text-xs font-semibold tracking-[0.28em] text-blush uppercase sm:text-sm">
                A LITTLE MELLO MAGIC.
              </p>
              <h1
                id="order-hero-title"
                className="mt-5 font-display text-[clamp(3.3rem,7.8vw,6.4rem)] leading-[0.88] font-black tracking-[-0.035em] text-cream"
              >
                Your Shake.
                <span className="block text-blush">Your Rules.</span>
              </h1>
              <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-cream/78 sm:text-lg lg:mx-0">
                Life is sweeter when you make it your own. Pick your favourite flavour, add your
                little extras, and create something delicious.
              </p>
              <div className="mt-9 flex justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={() => scrollToSection("pick-your-happy")}
                  className="group inline-flex h-14 items-center gap-3 rounded-full bg-cream pr-2 pl-7 text-sm font-bold tracking-[0.06em] text-plum-deep transition-transform duration-200 hover:scale-[1.03]"
                >
                  CREATE MY SHAKE
                  <span className="grid size-10 place-items-center rounded-full bg-plum-deep text-cream">
                    <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:rotate-45" />
                  </span>
                </button>
              </div>
            </div>

            {/* Single large isolated 3D milkshake — updates smoothly with the selected flavour */}
            <div className="relative mx-auto flex h-[23rem] w-full max-w-[26rem] items-end justify-center sm:h-[29rem] lg:h-[34rem]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[14%] left-1/2 size-[19rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl transition-colors duration-500 sm:size-[24rem]"
                style={{ backgroundColor: activeShake.tint }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[3%] left-1/2 h-5 w-[48%] -translate-x-1/2 rounded-[50%] bg-black/45 blur-xl"
              />
              <img
                key={activeShake.id}
                src={activeShake.src}
                alt={activeShake.alt}
                className="order-swap relative z-10 h-[94%] w-auto max-w-full object-contain object-bottom drop-shadow-[0_2rem_2.2rem_rgba(0,0,0,0.48)]"
              />
            </div>
          </div>

          {/* Gentle curved transition into warm cream */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-[-1px] block h-10 w-full sm:h-14 lg:h-16"
          >
            <path d="M0,45 Q720,95 1440,20 L1440,80 L0,80 Z" className="fill-cream" />
          </svg>
        </section>

        {/* ---------- 2. Pick Your Happy (Open 3×3 Boutique Gallery) ---------- */}
        <section
          id="pick-your-happy"
          aria-labelledby="pick-happy-title"
          className="scroll-mt-20 bg-cream px-5 pt-20 pb-24 sm:px-10 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2
                id="pick-happy-title"
                className="font-display text-[clamp(2.8rem,6.5vw,5.2rem)] leading-[0.9] font-black tracking-[-0.03em] text-plum-deep"
              >
                PICK YOUR HAPPY.
              </h2>
              <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-plum-deep/72 sm:text-lg">
                Nine irresistible flavours. Which one is calling your name?
              </p>
            </Reveal>

            <div
              role="radiogroup"
              aria-labelledby="pick-happy-title"
              className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-16"
            >
              {ORDER_SHAKES.map((shake) => {
                const isSelected = shake.id === activeShake.id;
                return (
                  <button
                    key={shake.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedId(shake.id)}
                    className="group relative flex h-full cursor-pointer flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-plum"
                  >
                    {/* Sculpted curved colour accent backdrop directly behind the glass */}
                    <div className="relative flex h-[20rem] w-full max-w-[18.5rem] items-end justify-center sm:h-[21.5rem]">
                      <div
                        aria-hidden="true"
                        className={`absolute inset-x-3 bottom-0 h-[76%] rounded-t-[999px] rounded-b-[2rem] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isSelected
                            ? "scale-[1.03] shadow-[0_24px_50px_-22px_rgba(36,14,53,0.32)] ring-2 ring-plum-deep"
                            : "group-hover:scale-[1.02] group-hover:shadow-[0_20px_42px_-24px_rgba(36,14,53,0.2)]"
                        }`}
                        style={{ backgroundColor: shake.tint }}
                      />

                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="order-swap absolute top-[20%] right-1 z-20 grid size-9 place-items-center rounded-full bg-plum-deep text-cream shadow-md"
                        >
                          <Check className="size-4.5 stroke-[2.8]" />
                        </span>
                      )}

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-[3%] left-1/2 h-3 w-[44%] -translate-x-1/2 rounded-[50%] bg-plum-deep/18 blur-md transition-transform duration-300 group-hover:scale-x-90"
                      />

                      <img
                        src={shake.src}
                        alt={shake.alt}
                        loading="lazy"
                        className={`relative z-10 h-[96%] w-auto max-w-full object-contain object-bottom transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isSelected
                            ? "-translate-y-2.5 scale-[1.03]"
                            : "group-hover:-translate-y-2"
                        }`}
                      />
                    </div>

                    <h3
                      className="mt-5 font-display text-[2.1rem] leading-none font-black tracking-[-0.025em]"
                      style={{ color: shake.accent }}
                    >
                      {shake.name}
                    </h3>
                    <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-plum-deep/70">
                      {shake.description}
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-4 text-sm">
                      <span className="font-semibold text-plum-deep tabular-nums">
                        {shake.unitPrice !== null
                          ? formatPrice(shake.unitPrice)
                          : "Price at counter"}
                      </span>
                      <span
                        className={`font-semibold transition-colors ${
                          isSelected
                            ? "rounded-full bg-plum-deep px-3 py-0.5 text-xs tracking-[0.06em] text-cream uppercase"
                            : "text-xs tracking-[0.08em] text-plum uppercase underline-offset-4 group-hover:underline"
                        }`}
                      >
                        {isSelected ? "Selected" : "Select"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- 3. Make It Yours (Clean Customisation Studio) ---------- */}
        <section
          id="make-it-yours"
          aria-labelledby="make-it-yours-title"
          className="relative scroll-mt-20 bg-blush px-5 pt-24 pb-28 text-plum-deep sm:px-10 sm:pt-28 sm:pb-32 lg:pt-32 lg:pb-36"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-[-1px] block h-10 w-full sm:h-14 lg:h-16"
          >
            <path d="M0,0 L1440,0 L1440,35 Q720,85 0,25 Z" className="fill-cream" />
          </svg>

          <div className="mx-auto grid max-w-6xl items-start gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
            {/* Left sticky isolated preview */}
            <div className="flex flex-col items-center text-center lg:sticky lg:top-28">
              <div className="relative flex h-[22rem] w-full max-w-[23rem] items-end justify-center sm:h-[26rem] lg:h-[28rem]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[4%] left-1/2 size-[17rem] -translate-x-1/2 rounded-full bg-cream/90 shadow-[0_24px_60px_-28px_rgba(36,14,53,0.18)] transition-colors duration-500 sm:size-[20rem]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[5%] left-1/2 h-3.5 w-[42%] -translate-x-1/2 rounded-[50%] bg-plum-deep/18 blur-md"
                />
                <img
                  key={activeShake.id}
                  src={activeShake.src}
                  alt={activeShake.alt}
                  className={`order-swap relative z-10 w-auto max-w-full object-contain object-bottom transition-transform duration-300 ${
                    selectedSize.id === "large" ? "h-full scale-[1.05]" : "h-[92%]"
                  }`}
                />
              </div>

              <div key={`label-${activeShake.id}`} className="order-swap mt-6">
                <h3
                  className="font-display text-4xl leading-none font-black tracking-[-0.025em]"
                  style={{ color: activeShake.accent }}
                >
                  {activeShake.name}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm text-plum-deep/75">
                  {activeShake.description}
                </p>
                <p className="mt-3 text-xs font-semibold tracking-[0.14em] text-plum uppercase">
                  {selectedSize.label} · {selectedSize.volume}
                </p>
                {extraLabels.length > 0 && (
                  <p className="mx-auto mt-2 max-w-xs text-xs font-medium text-plum-deep/75">
                    Added: {extraLabels.join(" · ")}
                  </p>
                )}
              </div>
            </div>

            {/* Right clean customisation controls */}
            <div className="space-y-12">
              <Reveal>
                <h2
                  id="make-it-yours-title"
                  className="font-display text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.9] font-black tracking-[-0.03em] text-plum-deep"
                >
                  MAKE IT YOURS.
                </h2>
                <p className="mt-3 max-w-md text-base leading-relaxed text-plum-deep/75 sm:text-lg">
                  Because your perfect shake should be made your way.
                </p>
              </Reveal>

              {/* Size */}
              <fieldset>
                <legend className="font-display text-2xl font-black text-plum-deep">
                  Choose your size
                </legend>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  {SIZES.map((size) => {
                    const active = size.id === sizeId;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSizeId(size.id)}
                        className={`flex items-center justify-between rounded-2xl px-6 py-5 text-left transition-all duration-200 ${
                          active
                            ? "bg-plum-deep text-cream shadow-[0_18px_40px_-20px_rgba(36,14,53,0.45)]"
                            : "bg-cream/80 text-plum-deep hover:bg-cream"
                        }`}
                      >
                        <div>
                          <span className="block font-display text-2xl leading-none font-black">
                            {size.label}
                          </span>
                          <span
                            className={`mt-1 block text-xs font-medium ${active ? "text-blush" : "text-plum"}`}
                          >
                            {size.volume}
                          </span>
                        </div>
                        {active && <Check className="size-5 shrink-0 stroke-[2.5]" />}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Extras */}
              <fieldset>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <legend className="font-display text-2xl font-black text-plum-deep">
                    Choose your extras
                  </legend>
                  <span className="text-xs font-medium text-plum-deep/65">Optional</span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {EXTRAS.map((extra) => {
                    const active = selectedExtras.includes(extra.id);
                    return (
                      <button
                        key={extra.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleExtra(extra.id)}
                        className={`flex items-center justify-between gap-3 rounded-2xl px-5 py-4 text-left text-sm font-semibold transition-all duration-200 ${
                          active
                            ? "bg-plum-deep text-cream shadow-[0_14px_30px_-16px_rgba(36,14,53,0.4)]"
                            : "bg-cream/80 text-plum-deep hover:bg-cream"
                        }`}
                      >
                        <span>{extra.label}</span>
                        <span
                          aria-hidden="true"
                          className={`grid size-5 shrink-0 place-items-center rounded-full border transition-colors ${
                            active ? "border-cream bg-cream text-plum-deep" : "border-plum-deep/30"
                          }`}
                        >
                          {active && <Check className="size-3 stroke-[3]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Quantity */}
              <div>
                <p className="font-display text-2xl font-black text-plum-deep">Quantity</p>
                <div className="mt-4 inline-flex items-center gap-5 rounded-full bg-cream px-2 py-2">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((n) => Math.max(1, n - 1))}
                    disabled={quantity <= 1}
                    className="grid size-11 place-items-center rounded-full bg-blush text-plum-deep transition-colors hover:bg-plum-deep hover:text-cream disabled:opacity-40 disabled:hover:bg-blush disabled:hover:text-plum-deep"
                  >
                    <Minus className="size-4" />
                  </button>
                  <span
                    aria-live="polite"
                    className="min-w-8 text-center font-display text-2xl font-black tabular-nums"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((n) => Math.min(10, n + 1))}
                    disabled={quantity >= 10}
                    className="grid size-11 place-items-center rounded-full bg-blush text-plum-deep transition-colors hover:bg-plum-deep hover:text-cream disabled:opacity-40 disabled:hover:bg-blush disabled:hover:text-plum-deep"
                  >
                    <Plus className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-[-1px] block h-10 w-full sm:h-14 lg:h-16"
          >
            <path d="M0,30 Q720,85 1440,25 L1440,80 L0,80 Z" className="fill-plum-deep" />
          </svg>
        </section>

        {/* ---------- 4. Live Order Summary ---------- */}
        <section
          id="your-mello-creation"
          aria-labelledby="summary-title"
          className="scroll-mt-20 bg-plum-deep px-5 pt-20 pb-24 text-cream sm:px-10 sm:pt-24 sm:pb-28"
        >
          <div className="mx-auto max-w-4xl">
            <Reveal className="text-center">
              <h2
                id="summary-title"
                className="font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.92] font-black tracking-[-0.03em] text-cream"
              >
                YOUR MELLO CREATION.
              </h2>
            </Reveal>

            <Reveal className="mt-12">
              <div className="grid items-center gap-10 rounded-[2.5rem] bg-cream p-7 text-plum-deep shadow-[0_36px_90px_-30px_rgba(0,0,0,0.55)] sm:p-11 md:grid-cols-[0.68fr_1.32fr]">
                {/* Clean isolated shake preview on soft tint circle */}
                <div className="relative mx-auto flex h-[17rem] w-full max-w-[16rem] items-end justify-center md:h-[20rem]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[2%] left-1/2 size-[13rem] -translate-x-1/2 rounded-full transition-colors duration-500 md:size-[15rem]"
                    style={{ backgroundColor: activeShake.tint }}
                  />
                  <img
                    key={activeShake.id}
                    src={activeShake.src}
                    alt={activeShake.alt}
                    className="order-swap relative z-10 h-[96%] w-auto max-w-full object-contain object-bottom"
                  />
                </div>

                {/* Clean hairline receipt breakdown */}
                <div>
                  <dl className="divide-y divide-plum-deep/12 text-sm sm:text-[0.95rem]">
                    <div className="flex items-baseline justify-between gap-4 pb-3.5">
                      <dt className="text-plum-deep/65">Flavour</dt>
                      <dd className="font-display text-2xl font-black text-plum-deep">
                        {activeShake.name}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="text-plum-deep/65">Size</dt>
                      <dd className="font-semibold">
                        {selectedSize.label} ({selectedSize.volume})
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="text-plum-deep/65">Extras</dt>
                      <dd className="max-w-[17rem] text-right font-semibold">
                        {extraLabels.length > 0 ? extraLabels.join(", ") : "Classic blend"}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="text-plum-deep/65">Quantity</dt>
                      <dd className="font-semibold tabular-nums">{quantity}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="text-plum-deep/65">Unit price</dt>
                      <dd className="font-semibold tabular-nums">
                        {unitPrice !== null ? formatPrice(unitPrice) : "At counter"}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 pt-4">
                      <dt className="font-display text-2xl font-black text-plum-deep">Total</dt>
                      <dd className="font-display text-4xl font-black text-plum tabular-nums">
                        {totalPrice !== null ? formatPrice(totalPrice) : "At counter"}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-3 text-xs leading-relaxed text-plum-deep/65">
                    {totalPrice !== null
                      ? "Calculated from MELLO's existing sample menu price. Size and extras pricing is confirmed at the counter."
                      : "Pricing for this flavour, size, and extras is confirmed at the counter."}
                  </p>

                  <button
                    type="button"
                    onClick={handleLetsOrder}
                    className="group mt-7 inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-plum-deep pr-2 pl-7 text-sm font-bold tracking-[0.07em] text-cream transition-transform duration-200 hover:scale-[1.02] sm:w-auto"
                  >
                    LET&apos;S ORDER!
                    <span className="grid size-10 place-items-center rounded-full bg-blush text-plum-deep">
                      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:rotate-45" />
                    </span>
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Minimal footer */}
      <footer className="border-t border-cream/10 bg-plum-deep px-5 py-8 text-cream/75 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
          <a href="/" className="font-display text-xl font-black tracking-[0.04em] text-cream">
            MELLO
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blush transition-opacity hover:opacity-80"
          >
            <ArrowLeft className="size-4" />
            Back to main site
          </a>
        </div>
      </footer>

      {/* Honest frontend-only confirmation modal (no fake backend order submission) */}
      {confirmationOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-plum-deep/75 p-4 backdrop-blur-md"
          onClick={() => setConfirmationOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-[2.25rem] bg-cream p-7 text-plum-deep shadow-[0_32px_90px_-20px_rgba(0,0,0,0.65)] sm:p-9"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setConfirmationOpen(false)}
              className="absolute top-5 right-5 grid size-10 place-items-center rounded-full bg-plum-deep/8 text-plum-deep transition-colors hover:bg-plum-deep hover:text-cream"
            >
              <X className="size-4" />
            </button>

            <p className="text-xs font-semibold tracking-[0.22em] text-plum uppercase">
              Ready to share
            </p>
            <h3 id="confirm-title" className="mt-2 font-display text-3xl font-black text-plum-deep">
              {activeShake.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-plum-deep/75">
              Online checkout isn&apos;t connected yet, so no order has been submitted or charged.
              Copy your creation below to share at the MELLO counter.
            </p>

            <dl className="mt-5 divide-y divide-plum-deep/10 text-sm">
              <div className="flex justify-between gap-4 py-2">
                <dt className="text-plum-deep/65">Size</dt>
                <dd className="font-semibold">
                  {selectedSize.label} ({selectedSize.volume})
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2">
                <dt className="text-plum-deep/65">Extras</dt>
                <dd className="max-w-[13rem] text-right font-semibold">
                  {extraLabels.length > 0 ? extraLabels.join(", ") : "None"}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2">
                <dt className="text-plum-deep/65">Quantity</dt>
                <dd className="font-semibold tabular-nums">{quantity}</dd>
              </div>
              <div className="flex justify-between gap-4 pt-3">
                <dt className="font-display text-xl font-black">Total</dt>
                <dd className="font-display text-2xl font-black text-plum tabular-nums">
                  {totalPrice !== null ? formatPrice(totalPrice) : "At counter"}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-plum-deep px-5 text-sm font-semibold text-cream transition-transform hover:scale-[1.02]"
              >
                <Copy className="size-4" />
                Copy summary
              </button>
              <button
                type="button"
                onClick={() => setConfirmationOpen(false)}
                className="inline-flex h-12 items-center justify-center rounded-full border border-plum-deep/20 px-5 text-sm font-semibold text-plum-deep transition-colors hover:bg-plum-deep/6"
              >
                Edit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
