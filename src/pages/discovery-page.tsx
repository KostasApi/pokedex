import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PokemonCard } from "@/components/pokemon-card";
import { usePokemonList } from "@/hooks/use-pokemon-list";
import { usePokemonTypes } from "@/hooks/use-pokemon-types";
import { usePokemonByType } from "@/hooks/use-pokemon-by-type";
import { useTeamStore } from "@/stores/team-store";
import type { PokemonListItem } from "@/types/pokemon";

const ITEMS_PER_PAGE = 40;

export function DiscoveryPage() {
  const [page, setPage] = useState(0);
  const [selectedType, setSelectedType] = useState<string | undefined>(
    undefined,
  );
  const [search, setSearch] = useState("");
  const team = useTeamStore((s) => s.team);

  const offset = page * ITEMS_PER_PAGE;
  const listQuery = usePokemonList(offset);

  const typesQuery = usePokemonTypes();

  const typeQuery = usePokemonByType(selectedType);

  // Determine which pokemon to display
  const { items, totalPages } = useMemo(() => {
    if (selectedType && typeQuery.data) {
      const allOfType: PokemonListItem[] = typeQuery.data.pokemon.map(
        (entry) => ({
          name: entry.pokemon.name,
          url: entry.pokemon.url,
        }),
      );

      const total = Math.ceil(allOfType.length / ITEMS_PER_PAGE);
      const start = page * ITEMS_PER_PAGE;

      return {
        items: allOfType.slice(start, start + ITEMS_PER_PAGE),
        totalPages: total,
      };
    }

    if (listQuery.data) {
      return {
        items: listQuery.data.results,
        totalPages: Math.ceil(listQuery.data.count / ITEMS_PER_PAGE),
      };
    }

    return { items: [], totalPages: 0 };
  }, [selectedType, typeQuery.data, listQuery.data, page]);

  // Client-side search on visible page
  const filtered = useMemo(() => {
    if (!search.trim()) return items;
    const term = search.toLowerCase();
    return items.filter((p) => p.name.toLowerCase().includes(term));
  }, [items, search]);

  const isLoading = selectedType ? typeQuery.isFetching : listQuery.isFetching;
  const isError = selectedType ? typeQuery.isError : listQuery.isError;

  const allTypes = typesQuery.data?.results;

  function handleTypeChange(value: string) {
    setPage(0);
    setSearch("");
    setSelectedType(value === "all" ? undefined : value);
  }

  const hasFilters = search.trim() !== "" || selectedType !== undefined;

  function clearFilters() {
    setPage(0);
    setSearch("");
    setSelectedType(undefined);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 gap-3">
          <Input
            placeholder="Search on this page..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs"
          />
          <Select
            value={selectedType ?? "all"}
            onValueChange={handleTypeChange}
          >
            <SelectTrigger className="w-40 capitalize">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {allTypes?.map((t) => (
                <SelectItem key={t.name} value={t.name} className="capitalize">
                  {t.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {hasFilters && (
            <Button
              variant="outline"
              size="default"
              className="text-destructive hover:text-destructive"
              onClick={clearFilters}
            >
              <XIcon className="size-4" />
              Clear
            </Button>
          )}
        </div>

        {team.length > 0 && (
          <Button asChild variant="outline">
            <Link to="/team">View Team ({team.length}/3)</Link>
          </Button>
        )}
      </div>

      {/* Error state */}
      {isError && (
        <p className="text-center text-destructive">
          Failed to load Pokemon. Please try again later.
        </p>
      )}

      {/* Loading state */}
      {isLoading && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
            <Card key={i}>
              <CardContent className="flex flex-col items-center gap-2 p-4">
                <Skeleton className="size-24 rounded-full" />
                <Skeleton className="h-3 w-10" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-6 w-20 rounded-md" />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Grid */}
      {!isLoading && !isError && (
        <>
          {filtered.length === 0 ? (
            <p className="text-center text-muted-foreground">
              No Pokemon found.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {filtered.map((pokemon) => (
                <PokemonCard key={pokemon.name} pokemon={pokemon} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="outline"
                size="sm"
                className="w-24"
                disabled={page === 0}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {page + 1} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                className="w-24"
                disabled={page >= totalPages - 1}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
