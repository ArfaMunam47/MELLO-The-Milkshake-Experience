import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Dock } from "@/components/hero/Dock";
import { flavours } from "@/lib/flavours";

afterEach(cleanup);

const noop = () => {};

describe("Bottom-left thumbnail", () => {
  it("shows the flavour currently selected, for all six", () => {
    flavours.forEach((flavour, active) => {
      render(
        <Dock active={active} liked={false} onLike={noop} onAdd={noop} onStep={noop} onSelect={noop} />,
      );
      const thumbnail = screen.getByRole("button", { name: new RegExp(`^${flavour.name} shown`) });
      expect(thumbnail.querySelector("img")?.getAttribute("src")).toBe(flavour.cup);
      cleanup();
    });
  });
});
