import { ArrowUpRight, ChevronDown, Menu, ShoppingBag } from "lucide-react";
import { useRef } from "react";
import { toast } from "sonner";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { flavours } from "@/lib/flavours";
import { scrollToSection } from "@/lib/scroll";

const linkClass =
  "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-glass-strong focus-visible:outline-2 focus-visible:outline-on-flavour lg:px-5";

export function Navbar({
  cartCount,
  onSelect,
}: {
  cartCount: number;
  onSelect: (index: number) => void;
}) {
  // Menus hand focus back to their button when they close, which would cancel the scroll.
  const destination = useRef<string | null>(null);
  const goAfterClose = (event: Event) => {
    if (!destination.current) return;
    event.preventDefault();
    scrollToSection(destination.current);
    destination.current = null;
  };
  const goTo = (id: string) => () => {
    destination.current = id;
  };

  const flavourItems = flavours.map((flavour, index) => (
    <DropdownMenuItem key={flavour.id} onSelect={() => onSelect(index)}>
      <span className="text-muted-foreground tabular-nums">0{index + 1}</span>
      {flavour.name}
    </DropdownMenuItem>
  ));

  return (
    <header className="glass absolute inset-x-3 top-3 z-40 flex h-16 items-center justify-between rounded-[1.4rem] pr-2 pl-4 text-on-flavour sm:inset-x-5 sm:top-5 sm:h-[4.5rem] sm:pr-3 sm:pl-6 [@media(max-height:500px)]:top-2 [@media(max-height:500px)]:h-13">
      <button
        type="button"
        onClick={() => onSelect(0)}
        className="flex items-center gap-2 font-display text-xl font-black tracking-[0.04em] min-[400px]:text-2xl sm:text-[1.7rem]"
      >
        <svg viewBox="0 0 40 52" className="h-7 w-auto fill-current" aria-hidden="true">
          <path d="M22 0c1 7-9 8-9 15C6 16 2 20 2 25h36c0-5-4-9-10-10 4-5 1-12-6-15ZM5 29l4 19c.5 2 2 4 4 4h14c2 0 3.500-2 4-4l4-19Z" />
        </svg>
        MELLO
      </button>

      <nav
        aria-label="Main"
        className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-glass-border/50 bg-glass p-1 md:flex"
      >
        <button type="button" className={`${linkClass} bg-glass-strong`} onClick={() => onSelect(0)}>
          Home
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger className={linkClass}>
            Our Shakes <ChevronDown className="size-3.5" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="center"
            onCloseAutoFocus={goAfterClose}
            className="min-w-44 rounded-2xl p-2 font-sans"
          >
            {flavourItems}
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={goTo("shakes")}>See the shake menu</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <button type="button" className={`${linkClass} max-lg:hidden`} onClick={() => scrollToSection("story")}>
          About Us
        </button>
        <button type="button" className={`${linkClass} max-lg:hidden`} onClick={() => scrollToSection("contact")}>
          Contact
        </button>
      </nav>

      <div className="flex items-center gap-1.5 sm:gap-3">
        <button
          type="button"
          aria-label={`Cart, ${cartCount} items`}
          onClick={() =>
            toast(cartCount ? `${cartCount} in your cart. Checkout is coming soon.` : "Your cart is empty.")
          }
          className="relative grid size-10 place-items-center rounded-full transition-colors hover:bg-glass-strong"
        >
          <ShoppingBag className="size-5" />
          {cartCount > 0 && (
            <span className="absolute top-0.5 right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-on-flavour px-1 text-[0.65rem] font-bold text-flavour-deep tabular-nums">
              {cartCount}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => scrollToSection("shakes")}
          className="group flex h-11 items-center gap-3 rounded-full bg-on-flavour pr-1.5 pl-4 text-sm font-semibold whitespace-nowrap text-flavour-deep transition-transform hover:scale-[1.03] sm:h-12 sm:pl-6"
        >
          Order now
          <span className="grid size-8 place-items-center rounded-full bg-flavour-deep text-on-flavour sm:size-9">
            <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
          </span>
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="Menu"
            className="grid size-10 place-items-center rounded-full hover:bg-glass-strong lg:hidden"
          >
            <Menu className="size-5" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            onCloseAutoFocus={goAfterClose}
            className="min-w-48 rounded-2xl p-2 font-sans"
          >
            {flavourItems}
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={goTo("shakes")}>Shake menu</DropdownMenuItem>
            <DropdownMenuItem onSelect={goTo("story")}>About Us</DropdownMenuItem>
            <DropdownMenuItem onSelect={goTo("contact")}>Contact</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
