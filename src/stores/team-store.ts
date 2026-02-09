import { create } from "zustand";

const MAX_TEAM_SIZE = 3;

interface TeamState {
  team: number[];
  addToTeam: (id: number) => void;
  removeFromTeam: (id: number) => void;
  isInTeam: (id: number) => boolean;
  clearTeam: () => void;
  setTeam: (ids: number[]) => void;
}

export const useTeamStore = create<TeamState>((set, get) => ({
  team: [],

  addToTeam: (id) => {
    const { team } = get();
    if (team.length >= MAX_TEAM_SIZE || team.includes(id)) return;
    set({ team: [...team, id] });
  },

  removeFromTeam: (id) => {
    set((state) => ({
      team: state.team.filter((memberId) => memberId !== id),
    }));
  },

  isInTeam: (id) => get().team.includes(id),

  clearTeam: () => set({ team: [] }),

  setTeam: (ids) => set({ team: ids.slice(0, MAX_TEAM_SIZE) }),
}));
