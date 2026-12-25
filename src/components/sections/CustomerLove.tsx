import { Reveal } from "@/components/sections/Reveal";

/** Placeholder reviews: replace the words and names with real customer feedback. */
const testimonials = [
  {
    quote: "Add a real customer's words here: the flavour they chose and why they loved it.",
    name: "Customer name",
    detail: "Favourite shake",
    look: "bg-cream text-plum-deep -rotate-3 md:mt-8",
  },
  {
    quote: "A short line about a favourite visit, a first sip or a shake shared with friends.",
    name: "Customer name",
    detail: "Favourite shake",
    look: "bg-plum text-cream rotate-2",
  },
  {
    quote: "Another happy moment goes here. One or two sentences reads best.",
    name: "Customer name",
    detail: "Favourite shake",
    look: "bg-candy text-plum-deep -rotate-1 md:mt-16",
  },
  {
    quote: "What did someone say after trying a new flavour? Their words belong here.",
    name: "Customer name",
    detail: "Favourite shake",
    look: "bg-candy text-plum-deep rotate-2 md:mt-8",
  },
  {
    quote: "Share a real note about the shake a regular keeps coming back for.",
    name: "Customer name",
    detail: "Favourite shake",
    look: "bg-cream text-plum-deep -rotate-2",
  },
  {
    quote: "A cheerful line from a family, a student or a friend group goes here.",
    name: "Customer name",
    detail: "Favourite shake",
    look: "bg-plum text-cream rotate-1 md:mt-16",
  },
];

export function CustomerLove() {
  return (
    <section
      id="love"
      aria-labelledby="love-title"
      className="overflow-hidden bg-lilac px-5 py-24 text-plum-deep sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <h2
            id="love-title"
            className="font-display text-[clamp(3.5rem,10vw,8.5rem)] leading-[0.85] font-black tracking-[-0.04em]"
          >
            Customer love
          </h2>
          <p className="mx-auto mt-6 inline-block rounded-full border-2 border-dashed border-plum-deep/40 px-5 py-2 text-sm font-medium">
            Sample reviews, waiting for real ones
          </p>
        </Reveal>

        <ul className="mt-16 grid gap-10 md:grid-cols-3 md:gap-7">
          {testimonials.map((item, i) => (
            <li key={i}>
              <Reveal className="h-full">
                <figure
                  className={`flex min-h-72 flex-col rounded-[2.5rem] p-8 shadow-xl transition-[translate,rotate,box-shadow] duration-300 hover:-translate-y-3 hover:rotate-0 hover:shadow-2xl ${item.look}`}
                >
                  <span aria-hidden="true" className="h-14 font-display text-8xl leading-none font-black opacity-40">
                    “
                  </span>
                  <blockquote className="flex-1 font-display text-2xl leading-snug font-extrabold">
                    {item.quote}
                  </blockquote>
                  <figcaption className="mt-6 text-sm">
                    <span className="block font-semibold">{item.name}</span>
                    <span className="opacity-75">{item.detail} · placeholder</span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
