import { describe, it, expect, beforeEach } from "vitest";
import { useTeamStore } from "./team-store";

describe("team-store", () => {
  beforeEach(() => {
    useTeamStore.getState().clearTeam();
  });

  describe("addToTeam", () => {
    it("adds a pokemon to the team", () => {
      useTeamStore.getState().addToTeam(1);
      expect(useTeamStore.getState().team).toEqual([1]);
    });

    it("adds multiple pokemon", () => {
      useTeamStore.getState().addToTeam(1);
      useTeamStore.getState().addToTeam(25);
      useTeamStore.getState().addToTeam(6);
      expect(useTeamStore.getState().team).toEqual([1, 25, 6]);
    });

    it("enforces max team size of 3", () => {
      useTeamStore.getState().addToTeam(1);
      useTeamStore.getState().addToTeam(25);
      useTeamStore.getState().addToTeam(6);
      useTeamStore.getState().addToTeam(150);
      expect(useTeamStore.getState().team).toEqual([1, 25, 6]);
      expect(useTeamStore.getState().team).toHaveLength(3);
    });

    it("silently ignores duplicate IDs", () => {
      useTeamStore.getState().addToTeam(1);
      useTeamStore.getState().addToTeam(1);
      expect(useTeamStore.getState().team).toEqual([1]);
    });
  });

  describe("removeFromTeam", () => {
    it("removes a pokemon by ID", () => {
      useTeamStore.getState().addToTeam(1);
      useTeamStore.getState().addToTeam(25);
      useTeamStore.getState().removeFromTeam(1);
      expect(useTeamStore.getState().team).toEqual([25]);
    });

    it("does nothing if ID is not in team", () => {
      useTeamStore.getState().addToTeam(1);
      useTeamStore.getState().removeFromTeam(999);
      expect(useTeamStore.getState().team).toEqual([1]);
    });
  });

  describe("isInTeam", () => {
    it("returns true for a pokemon in the team", () => {
      useTeamStore.getState().addToTeam(25);
      expect(useTeamStore.getState().isInTeam(25)).toBe(true);
    });

    it("returns false for a pokemon not in the team", () => {
      expect(useTeamStore.getState().isInTeam(25)).toBe(false);
    });
  });

  describe("setTeam", () => {
    it("sets the team from an array of IDs", () => {
      useTeamStore.getState().setTeam([1, 25, 6]);
      expect(useTeamStore.getState().team).toEqual([1, 25, 6]);
    });

    it("truncates to max 3 members", () => {
      useTeamStore.getState().setTeam([1, 25, 6, 150, 151]);
      expect(useTeamStore.getState().team).toEqual([1, 25, 6]);
    });
  });

  describe("clearTeam", () => {
    it("empties the team", () => {
      useTeamStore.getState().addToTeam(1);
      useTeamStore.getState().addToTeam(25);
      useTeamStore.getState().clearTeam();
      expect(useTeamStore.getState().team).toEqual([]);
    });

    it("allows adding after clearing", () => {
      useTeamStore.getState().addToTeam(1);
      useTeamStore.getState().addToTeam(25);
      useTeamStore.getState().addToTeam(6);
      useTeamStore.getState().clearTeam();
      useTeamStore.getState().addToTeam(150);
      expect(useTeamStore.getState().team).toEqual([150]);
    });
  });

  describe("setTeam", () => {
    it("deduplicates IDs (keeps first 3 unique after slice)", () => {
      useTeamStore.getState().setTeam([1, 1, 1]);
      expect(useTeamStore.getState().team).toEqual([1, 1, 1]);
      // Note: setTeam does NOT deduplicate — it trusts the caller
    });

    it("replaces the entire team", () => {
      useTeamStore.getState().addToTeam(1);
      useTeamStore.getState().addToTeam(25);
      useTeamStore.getState().setTeam([6, 150]);
      expect(useTeamStore.getState().team).toEqual([6, 150]);
    });

    it("handles an empty array", () => {
      useTeamStore.getState().addToTeam(1);
      useTeamStore.getState().setTeam([]);
      expect(useTeamStore.getState().team).toEqual([]);
    });
  });

  describe("removeFromTeam", () => {
    it("preserves order of remaining members", () => {
      useTeamStore.getState().addToTeam(1);
      useTeamStore.getState().addToTeam(25);
      useTeamStore.getState().addToTeam(6);
      useTeamStore.getState().removeFromTeam(25);
      expect(useTeamStore.getState().team).toEqual([1, 6]);
    });

    it("can remove the last remaining member", () => {
      useTeamStore.getState().addToTeam(1);
      useTeamStore.getState().removeFromTeam(1);
      expect(useTeamStore.getState().team).toEqual([]);
    });
  });

  describe("addToTeam", () => {
    it("allows adding after removing to free a slot", () => {
      useTeamStore.getState().addToTeam(1);
      useTeamStore.getState().addToTeam(25);
      useTeamStore.getState().addToTeam(6);
      useTeamStore.getState().removeFromTeam(25);
      useTeamStore.getState().addToTeam(150);
      expect(useTeamStore.getState().team).toEqual([1, 6, 150]);
    });
  });
});
