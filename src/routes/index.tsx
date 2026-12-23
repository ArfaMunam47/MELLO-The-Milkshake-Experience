import { createFileRoute } from "@tanstack/react-router";

import { MelloHero } from "@/components/hero/MelloHero";

const title = "MELLO — Six milkshakes, one happy mood";
const description =
  "Meet MELLO's six milkshakes: Strawberry, Blueberry, Mango, Kiwi, Chocolate and Vanilla.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MelloHero,
});
