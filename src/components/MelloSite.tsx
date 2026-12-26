import { useState } from "react";
import { toast } from "sonner";

import { MelloHero } from "@/components/hero/MelloHero";
import { CustomerLove } from "@/components/sections/CustomerLove";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { Ingredients } from "@/components/sections/Ingredients";
import { ShakeEdit } from "@/components/sections/ShakeEdit";
import { ShakeMenu } from "@/components/sections/ShakeMenu";
import { Spotlight } from "@/components/sections/Spotlight";
import { Story } from "@/components/sections/Story";

/** The whole page. The cart is counted here so the hero and the menu share it. */
export function MelloSite() {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = (product: string) => {
    setCartCount((n) => n + 1);
    toast(`${product} added to your cart.`);
  };

  return (
    <>
      <main className="font-sans">
        <MelloHero cartCount={cartCount} onAdd={addToCart} />
        <ShakeMenu onAdd={addToCart} />
        <Ingredients />
        <Story />
        <Spotlight />
        <CustomerLove />
        <ShakeEdit />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
