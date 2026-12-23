import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { MelloSite } from "@/components/MelloSite";
import { flavours } from "@/lib/flavours";

afterEach(cleanup);

describe("Shake menu", () => {
  it("adds shakes from the menu and the first screen to one cart", () => {
    render(<MelloSite />);
    for (const flavour of flavours) {
      fireEvent.click(screen.getByRole("button", { name: `Add ${flavour.product} to cart` }));
    }
    fireEvent.click(screen.getByRole("button", { name: "Add to cart" }));

    expect(screen.getByRole("button", { name: `Cart, ${flavours.length + 1} items` })).toBeInTheDocument();
  });
});
