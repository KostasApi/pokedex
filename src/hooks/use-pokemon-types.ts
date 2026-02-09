import { useQuery } from "@tanstack/react-query";
import { fetchTypeList } from "@/services/pokemon-service";

export function usePokemonTypes() {
  return useQuery({
    queryKey: ["pokemon-types"],
    queryFn: fetchTypeList,
    staleTime: Infinity,
  });
}
