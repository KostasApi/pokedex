/** GET /pokemon?offset=X&limit=Y */
export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

/** GET /pokemon/{id} */
export interface PokemonStat {
  base_stat: number;
  stat: {
    name: string;
  };
}

export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonAbility {
  ability: {
    name: string;
  };
  is_hidden: boolean;
}

export interface PokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
    other: {
      "official-artwork": {
        front_default: string | null;
      };
    };
  };
  stats: PokemonStat[];
  types: PokemonType[];
  abilities: PokemonAbility[];
}

/** GET /type */
export interface TypeListResponse {
  results: {
    name: string;
    url: string;
  }[];
}

/** GET /type/{name} */
export interface TypePokemonEntry {
  pokemon: {
    name: string;
    url: string;
  };
}

export interface TypeDetailResponse {
  name: string;
  pokemon: TypePokemonEntry[];
}

/** Team store */
export interface TeamMember {
  id: number;
}
