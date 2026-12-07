import { describe, expect, it } from "vitest";
import { contrastRatio, pairUrl, parseHex } from "./contrast";

describe("hex colors", () => {
  it.each([
    [" #fF0 ", "#FFFF00"],
    ["abc", "#AABBCC"],
    ["18eF73", "#18EF73"],
  ])("normalizes %s", (raw, expected) => expect(parseHex(raw)).toBe(expected));
  it.each([
    null,
    undefined,
    "",
    "red",
    "#1234",
    "000000ff",
    "url(x)",
    ["fff", "000"],
  ])("rejects %j", (value) => expect(parseHex(value)).toBeNull());
  it("encodes both colors in a link", () => {
    const url = new URL(pairUrl("#123456", "#FFFFFF"), "https://example.test");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      ink: "#123456",
      paper: "#FFFFFF",
    });
  });
});
describe("relative luminance contrast", () => {
  it("covers the full range in either order", () => {
    expect(contrastRatio("#000000", "#FFFFFF")).toBe(21);
    expect(contrastRatio("#FFFFFF", "#000000")).toBe(21);
    expect(contrastRatio("#112233", "#112233")).toBe(1);
  });
  it("weights each sRGB channel", () =>
    expect(contrastRatio("#FF0000", "#FFFFFF")).toBeCloseTo(3.9985, 4));
  it("handles both sides of the dark-channel cutoff", () =>
    expect(contrastRatio("#0A0A0A", "#0B0B0B")).toBeCloseTo(1.0059, 4));
});
