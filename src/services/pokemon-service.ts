import { api } from "@/lib/api";
import type {
  PokemonListResponse,
  PokemonDetail,
  TypeListResponse,
  TypeDetailResponse,
} from "@/types/pokemon";

const ITEMS_PER_PAGE = 40;

export async function fetchPokemonList(offset: number, limit = ITEMS_PER_PAGE) {
  const { data } = await api.get<PokemonListResponse>("/pokemon", {
    params: { offset, limit },
  });
  return data;
}

export async function fetchPokemonDetail(idOrName: string | number) {
  const { data } = await api.get<PokemonDetail>(`/pokemon/${idOrName}`);
  return data;
}

export async function fetchTypeList() {
  const { data } = await api.get<TypeListResponse>("/type", {
    params: {
      limit: 40,
    },
  });
  return data;
}

export async function fetchPokemonByType(typeName: string) {
  const { data } = await api.get<TypeDetailResponse>(`/type/${typeName}`);
  return data;
}
