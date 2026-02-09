import { describe, it, expect } from "vitest";
import { getIdFromUrl, getSpriteUrl } from "./pokemon-utils";

describe("getIdFromUrl", () => {
  it("extracts ID from a standard PokeAPI URL", () => {
    expect(getIdFromUrl("https://pokeapi.co/api/v2/pokemon/25/")).toBe(25);
  });

  it("handles URL without trailing slash", () => {
    expect(getIdFromUrl("https://pokeapi.co/api/v2/pokemon/1")).toBe(1);
  });

  it("works with large IDs", () => {
    expect(getIdFromUrl("https://pokeapi.co/api/v2/pokemon/10001/")).toBe(
      10001,
    );
  });

  it("extracts ID from a type pokemon URL", () => {
    expect(getIdFromUrl("https://pokeapi.co/api/v2/pokemon/132/")).toBe(132);
  });

  it("returns 0 for an empty string", () => {
    expect(getIdFromUrl("")).toBe(0);
  });

  it("returns NaN for a URL with no numeric segment", () => {
    expect(getIdFromUrl("https://pokeapi.co/api/v2/pokemon/")).toBeNaN();
  });

  it("returns 0 for a URL with multiple trailing slashes", () => {
    // Number("") is 0, not NaN — the trailing slash strip only removes one
    expect(getIdFromUrl("https://pokeapi.co/api/v2/pokemon/25///")).toBe(0);
  });
});

describe("getSpriteUrl", () => {
  it("constructs the correct artwork URL", () => {
    expect(getSpriteUrl(25)).toBe(
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    );
  });

  it("works with ID 1", () => {
    expect(getSpriteUrl(1)).toContain("/1.png");
  });

  it("embeds the ID in the path", () => {
    expect(getSpriteUrl(150)).toContain("/150.png");
  });

  it("returns a .png URL", () => {
    expect(getSpriteUrl(25)).toMatch(/\.png$/);
  });
});
