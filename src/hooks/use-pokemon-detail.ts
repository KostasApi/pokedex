import { useQuery } from "@tanstack/react-query";
import { fetchPokemonDetail } from "@/services/pokemon-service";

export function usePokemonDetail(idOrName: string | number | undefined) {
  return useQuery({
    queryKey: ["pokemon-detail", idOrName],
    queryFn: () => fetchPokemonDetail(idOrName!),
    enabled: !!idOrName,
  });
}
