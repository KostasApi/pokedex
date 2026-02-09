import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchPokemonList } from "@/services/pokemon-service";

export function usePokemonList(offset: number) {
  return useQuery({
    queryKey: ["pokemon-list", offset],
    queryFn: () => fetchPokemonList(offset),
    placeholderData: keepPreviousData,
  });
}
