import { useQuery } from "@tanstack/react-query";
import { fetchPokemonByType } from "@/services/pokemon-service";

export function usePokemonByType(typeName: string | undefined) {
  return useQuery({
    queryKey: ["pokemon-by-type", typeName],
    queryFn: () => fetchPokemonByType(typeName!),
    enabled: !!typeName,
  });
}
