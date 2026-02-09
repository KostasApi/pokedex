import { useQueries } from "@tanstack/react-query";
import { fetchPokemonDetail } from "@/services/pokemon-service";

export function useTeamDetails(ids: number[]) {
  return useQueries({
    queries: ids.map((id) => ({
      queryKey: ["pokemon-detail", id],
      queryFn: () => fetchPokemonDetail(id),
    })),
  });
}
