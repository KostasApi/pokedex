import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  fetchPokemonList,
  fetchPokemonDetail,
  fetchTypeList,
  fetchPokemonByType,
} from "./pokemon-service";

vi.mock("@/lib/api", () => ({
  api: {
    get: vi.fn(),
  },
}));

import { api } from "@/lib/api";
const mockGet = vi.mocked(api.get);

describe("pokemon-service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("fetchPokemonList", () => {
    it("calls /pokemon with offset and default limit of 40", async () => {
      mockGet.mockResolvedValueOnce({ data: { count: 1302, results: [] } });

      await fetchPokemonList(80);

      expect(mockGet).toHaveBeenCalledWith("/pokemon", {
        params: { offset: 80, limit: 40 },
      });
    });

    it("accepts a custom limit", async () => {
      mockGet.mockResolvedValueOnce({ data: { count: 1302, results: [] } });

      await fetchPokemonList(0, 20);

      expect(mockGet).toHaveBeenCalledWith("/pokemon", {
        params: { offset: 0, limit: 20 },
      });
    });

    it("returns the response data", async () => {
      const mockData = {
        count: 1302,
        next: null,
        previous: null,
        results: [
          { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
        ],
      };
      mockGet.mockResolvedValueOnce({ data: mockData });

      const result = await fetchPokemonList(0);

      expect(result).toEqual(mockData);
    });
  });

  describe("fetchPokemonDetail", () => {
    it("calls /pokemon/{id} with a numeric ID", async () => {
      mockGet.mockResolvedValueOnce({ data: { id: 25, name: "pikachu" } });

      await fetchPokemonDetail(25);

      expect(mockGet).toHaveBeenCalledWith("/pokemon/25");
    });

    it("calls /pokemon/{name} with a string name", async () => {
      mockGet.mockResolvedValueOnce({ data: { id: 25, name: "pikachu" } });

      await fetchPokemonDetail("pikachu");

      expect(mockGet).toHaveBeenCalledWith("/pokemon/pikachu");
    });
  });

  describe("fetchTypeList", () => {
    it("calls /type", async () => {
      mockGet.mockResolvedValueOnce({ data: { results: [] } });

      await fetchTypeList();

      expect(mockGet).toHaveBeenCalledWith("/type", {
        params: { limit: 40 },
      });
    });
  });

  describe("fetchPokemonByType", () => {
    it("calls /type/{name}", async () => {
      mockGet.mockResolvedValueOnce({ data: { name: "fire", pokemon: [] } });

      await fetchPokemonByType("fire");

      expect(mockGet).toHaveBeenCalledWith("/type/fire");
    });
  });
});
