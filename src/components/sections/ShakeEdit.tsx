import { useState } from "react";

import { Reveal } from "@/components/sections/Reveal";

type FlavourPalette = {
  highlight: string;
  midLight: string;
  mid: string;
  deep: string;
  extrude: string;
  stroke: string;
  rim: string;
};

type ShakeItem = {
  id: string;
  name: string;
  description: string;
  src: string;
  alt: string;
  blend: boolean;
  scaleClass: string;
  titlePullClass: string;
  palette: FlavourPalette;
  fontSize: number;
  letterSpacing: string;
  /** Quadratic curve control-point Y (lower = stronger upward arch). */
  archPeakY: number;
  /** Curve baseline Y at left/right ends. */
  archBaseY: number;
  /** Optional tighter horizontal span for short names so they curve cleanly across the arch. */
  archStartX?: number;
  archEndX?: number;
};

const shakes: ShakeItem[] = [
  {
    id: "vanilla",
    name: "Vanilla",
    description: "Velvety ivory bean cream with a whipped crown.",
    src: "/assets/flavours/vanilla-cup.webp",
    alt: "Vanilla milkshake in a tall stemmed glass with whipped cream",
    blend: false,
    scaleClass: "h-[95%] translate-y-0",
    titlePullClass: "-mb-[1.25rem] sm:-mb-[1.45rem] lg:-mb-[1.6rem]",
    palette: {
      highlight: "#F8E3AE",
      midLight: "#D7A955",
      mid: "#B6822E",
      deep: "#7C5214",
      extrude: "#513309",
      stroke: "#65410E",
      rim: "#FFF9EB",
    },
    fontSize: 47,
    letterSpacing: "0.025em",
    archPeakY: 18,
    archBaseY: 74,
  },
  {
    id: "butterscotch",
    name: "Butterscotch",
    description: "Warm golden caramel swirled with crunchy toffee.",
    src: "/assets/shake-edit/butterscotch.png",
    alt: "Butterscotch milkshake topped with whipped cream, caramel drizzle and toffee chunks",
    blend: false,
    scaleClass: "h-full translate-y-[1%]",
    titlePullClass: "-mb-[1.7rem] sm:-mb-[1.95rem] lg:-mb-[2.2rem]",
    palette: {
      highlight: "#FACA80",
      midLight: "#D78A33",
      mid: "#B25F11",
      deep: "#743806",
      extrude: "#472002",
      stroke: "#5E2B04",
      rim: "#FFF4DF",
    },
    fontSize: 40,
    letterSpacing: "0.012em",
    archPeakY: 12,
    archBaseY: 80,
  },
  {
    id: "blueberry",
    name: "Blueberry",
    description: "Deep violet wild berries folded into silky cream.",
    src: "/assets/flavours/blueberry-cup.webp",
    alt: "Blueberry milkshake in a tall stemmed glass with purple swirl",
    blend: false,
    scaleClass: "h-[95%] translate-y-0",
    titlePullClass: "-mb-[1.15rem] sm:-mb-[1.35rem] lg:-mb-[1.5rem]",
    palette: {
      highlight: "#CFA8FA",
      midLight: "#8654C7",
      mid: "#5C2F99",
      deep: "#361664",
      extrude: "#1E0A3D",
      stroke: "#2C1154",
      rim: "#F2EAFF",
    },
    fontSize: 44,
    letterSpacing: "0.015em",
    archPeakY: 16,
    archBaseY: 76,
  },
  {
    id: "chocolate",
    name: "Chocolate",
    description: "Deep cocoa rippled thick with rich chocolate sauce.",
    src: "/assets/flavours/chocolate-cup.webp",
    alt: "Chocolate milkshake in a tall stemmed glass with dark cocoa ripples",
    blend: false,
    scaleClass: "h-[95%] translate-y-0",
    titlePullClass: "-mb-[1.15rem] sm:-mb-[1.35rem] lg:-mb-[1.5rem]",
    palette: {
      highlight: "#C28666",
      midLight: "#844831",
      mid: "#532516",
      deep: "#2F1108",
      extrude: "#180602",
      stroke: "#260B04",
      rim: "#F7E8DD",
    },
    fontSize: 44,
    letterSpacing: "0.015em",
    archPeakY: 16,
    archBaseY: 76,
  },
  {
    id: "strawberry",
    name: "Strawberry",
    description: "Soft pink berry blend, fresh, fruity and smooth.",
    src: "/assets/flavours/strawberry-cup.webp",
    alt: "Strawberry milkshake in a tall stemmed glass with a pink swirl",
    blend: false,
    scaleClass: "h-[95%] translate-y-0",
    titlePullClass: "-mb-[1.05rem] sm:-mb-[1.2rem] lg:-mb-[1.35rem]",
    palette: {
      highlight: "#F8A2B6",
      midLight: "#DF4E70",
      mid: "#BF2449",
      deep: "#80112C",
      extrude: "#4F0718",
      stroke: "#670B22",
      rim: "#FFEAEE",
    },
    fontSize: 43,
    letterSpacing: "0.015em",
    archPeakY: 14,
    archBaseY: 78,
  },
  {
    id: "orange",
    name: "Orange",
    description: "Creamy citrus topped with fresh slice and zest.",
    src: "/assets/shake-edit/orange.png",
    alt: "Orange cream milkshake garnished with whipped cream, citrus zest and an orange slice",
    blend: false,
    scaleClass: "h-full translate-y-[1%]",
    titlePullClass: "-mb-[1.35rem] sm:-mb-[1.55rem] lg:-mb-[1.75rem]",
    palette: {
      highlight: "#FFCD7F",
      midLight: "#E88226",
      mid: "#C55909",
      deep: "#863702",
      extrude: "#532001",
      stroke: "#6C2A02",
      rim: "#FFF4E0",
    },
    fontSize: 48,
    letterSpacing: "0.025em",
    archPeakY: 18,
    archBaseY: 74,
  },
  {
    id: "black-currant",
    name: "Black Currant",
    description: "Rich purple berry layered with dark reduction drizzle.",
    src: "/assets/shake-edit/black-currant.png",
    alt: "Black currant milkshake with deep purple berry sauce, whipped cream and fresh currants",
    blend: false,
    scaleClass: "h-full translate-y-[1%]",
    titlePullClass: "-mb-[1.75rem] sm:-mb-[2rem] lg:-mb-[2.25rem]",
    palette: {
      highlight: "#D58DE0",
      midLight: "#933BA1",
      mid: "#691975",
      deep: "#3D0A46",
      extrude: "#220428",
      stroke: "#300638",
      rim: "#F9EBFC",
    },
    fontSize: 38,
    letterSpacing: "0.012em",
    archPeakY: 12,
    archBaseY: 80,
  },
  {
    id: "oreo",
    name: "Oreo",
    description: "Cookies and cream finished with dark fudge drip.",
    src: "/assets/shake-edit/oreo.png",
    alt: "Oreo cookies and cream milkshake with dark chocolate drip, cookie crumbs and whole cookie",
    blend: false,
    scaleClass: "h-full translate-y-[1%]",
    titlePullClass: "-mb-[1.7rem] sm:-mb-[1.95rem] lg:-mb-[2.2rem]",
    palette: {
      highlight: "#999197",
      midLight: "#4C454C",
      mid: "#262026",
      deep: "#120E12",
      extrude: "#070507",
      stroke: "#181318",
      rim: "#FCF5E9",
    },
    fontSize: 50,
    letterSpacing: "0.055em",
    archPeakY: 6,
    archBaseY: 80,
    archStartX: 74,
    archEndX: 286,
  },
  {
    id: "kitkat",
    name: "KitKat",
    description: "Thick milk chocolate crowned with crisp wafer fingers.",
    src: "/assets/shake-edit/kitkat.png",
    alt: "KitKat chocolate milkshake topped with whipped cream, chocolate drizzle and wafer fingers",
    blend: false,
    scaleClass: "h-full translate-y-[1%]",
    titlePullClass: "-mb-[1.55rem] sm:-mb-[1.8rem] lg:-mb-[2rem]",
    palette: {
      highlight: "#DAA07D",
      midLight: "#A15C3B",
      mid: "#74371D",
      deep: "#461D0B",
      extrude: "#290E04",
      stroke: "#381507",
      rim: "#FCEEE6",
    },
    fontSize: 49,
    letterSpacing: "0.025em",
    archPeakY: 18,
    archBaseY: 74,
  },
];

function CurvedFlavourTitle({ item }: { item: ShakeItem }) {
  const pathId = `shake-edit-arc-${item.id}`;
  const gradId = `shake-edit-grad-${item.id}`;
  const shadowId = `shake-edit-shadow-${item.id}`;
  const x0 = item.archStartX ?? 20;
  const x1 = item.archEndX ?? 340;
  const d = `M ${x0} ${item.archBaseY} Q 180 ${item.archPeakY} ${x1} ${item.archBaseY}`;

  const sharedTextStyle = {
    fontFamily: "var(--font-display)",
    fontSize: item.fontSize,
    fontWeight: 900,
    letterSpacing: item.letterSpacing,
  } as const;

  return (
    <h3
      className={`pointer-events-none relative z-10 flex w-full max-w-[19.5rem] justify-center ${item.titlePullClass}`}
    >
      <span className="sr-only">{item.name}</span>
      <svg
        viewBox="0 0 360 88"
        aria-hidden="true"
        className="h-auto w-full overflow-visible select-none"
      >
        <defs>
          <path id={pathId} d={d} fill="none" />
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={item.palette.highlight} />
            <stop offset="32%" stopColor={item.palette.midLight} />
            <stop offset="68%" stopColor={item.palette.mid} />
            <stop offset="100%" stopColor={item.palette.deep} />
          </linearGradient>
          <filter id={shadowId} x="-15%" y="-30%" width="130%" height="180%">
            <feDropShadow
              dx="0.8"
              dy="3.5"
              stdDeviation="2.6"
              floodColor={item.palette.extrude}
              floodOpacity="0.26"
            />
          </filter>
        </defs>

        {/* Soft ambient shadow lifting the embossed lettering off the cream surface */}
        <g filter={`url(#${shadowId})`}>
          {/* Oblique 4-plane sculpted 3D extrusion stack */}
          {[4.0, 3.0, 2.0, 1.0].map((step) => (
            <text
              key={step}
              transform={`translate(${(step * 0.3).toFixed(2)} ${step})`}
              fill={item.palette.extrude}
              stroke={item.palette.extrude}
              strokeWidth="1.25"
              strokeLinejoin="round"
              style={sharedTextStyle}
            >
              <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
                {item.name}
              </textPath>
            </text>
          ))}

          {/* Bevel contour stroke + glossy multi-stop enamel gradient face */}
          <text
            fill={`url(#${gradId})`}
            stroke={item.palette.stroke}
            strokeWidth="1.9"
            strokeLinejoin="round"
            style={{ ...sharedTextStyle, paintOrder: "stroke fill" }}
          >
            <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
              {item.name}
            </textPath>
          </text>
        </g>

        {/* Delicate raised specular rim highlight catching top studio light */}
        <text
          transform="translate(-0.45 -0.85)"
          fill="none"
          stroke={item.palette.rim}
          strokeWidth="0.9"
          strokeOpacity="0.68"
          strokeLinejoin="round"
          style={sharedTextStyle}
        >
          <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
            {item.name}
          </textPath>
        </text>
      </svg>
    </h3>
  );
}

function ShakeTile({ item }: { item: ShakeItem }) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="group flex h-full flex-col items-center text-center">
      <CurvedFlavourTitle item={item} />

      <div className="relative flex h-[20rem] w-full max-w-[19rem] items-end justify-center sm:h-[22rem] lg:h-[24.5rem]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[2%] left-1/2 h-3.5 w-[46%] -translate-x-1/2 rounded-[50%] bg-plum-deep/15 blur-md transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-90 group-hover:opacity-75 motion-reduce:transition-none"
        />
        {failed ? (
          <div className="flex h-[82%] w-[62%] items-center justify-center rounded-[2rem] border border-plum-deep/15 px-4 text-sm font-medium text-plum-deep/70">
            {item.name}
          </div>
        ) : (
          <img
            src={item.src}
            alt={item.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`relative w-auto max-w-full object-contain object-bottom transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 motion-reduce:transition-none ${item.scaleClass} ${
              item.blend ? "mix-blend-multiply" : ""
            }`}
          />
        )}
      </div>

      <figcaption className="mt-2.5 flex flex-col items-center">
        <p className="max-w-[15rem] text-sm leading-relaxed text-plum-deep/70">
          {item.description}
        </p>
      </figcaption>
    </figure>
  );
}

export function ShakeEdit() {
  return (
    <section
      id="shake-edit"
      aria-labelledby="shake-edit-title"
      className="overflow-hidden bg-cream px-5 py-16 text-plum-deep sm:px-10 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2
            id="shake-edit-title"
            className="font-display text-[clamp(2.75rem,6.5vw,5.75rem)] leading-[0.9] font-black tracking-[-0.03em] text-balance text-plum-deep"
          >
            THE SHAKE EDIT
          </h2>
          <p className="mx-auto mt-3.5 max-w-md text-lg leading-relaxed text-plum-deep/75">
            Nine flavours. Endless reasons to smile.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-12">
          {shakes.map((item) => (
            <li key={item.id}>
              <Reveal className="h-full">
                <ShakeTile item={item} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
