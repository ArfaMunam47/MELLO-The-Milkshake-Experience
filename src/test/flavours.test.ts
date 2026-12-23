import { describe, expect, it } from "vitest";

import { flavours } from "@/lib/flavours";

describe("MELLO flavours", () => {
  it("offers exactly six flavours, in order, each with its own artwork", () => {
    expect(flavours.map((f) => f.name)).toEqual([
      "Strawberry",
      "Blueberry",
      "Mango",
      "Kiwi",
      "Chocolate",
      "Vanilla",
    ]);
    const art = flavours.flatMap((f) => [f.cup, f.wave, ...new Set(f.bits.map((b) => b.src))]);
    expect(new Set(art).size).toBe(art.length);
  });
});
