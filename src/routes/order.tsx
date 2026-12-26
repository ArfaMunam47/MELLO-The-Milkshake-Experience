import { createFileRoute } from "@tanstack/react-router";

import { OrderPage } from "@/components/order/OrderPage";

const title = "Order Your Shake — MELLO";
const description =
  "Your craving, your creation. Choose from nine signature MELLO milkshakes, customise your size and toppings, and build your order.";

export const Route = createFileRoute("/order")({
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
  component: OrderPage,
});
