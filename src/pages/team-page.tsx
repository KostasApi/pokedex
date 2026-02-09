import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { CheckIcon, CopyIcon } from "lucide-react";
import { TypeBadge } from "@/components/type-badge";
import { StatBar } from "@/components/stat-bar";
import { useTeamDetails } from "@/hooks/use-team-details";
import { useTeamStore } from "@/stores/team-store";
import type { PokemonDetail } from "@/types/pokemon";

export function TeamPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { team, setTeam, removeFromTeam } = useTeamStore();
  const results = useTeamDetails(team);

  const hasInitialized = useRef(false);

  // On mount: if store is empty but URL has pokemon, populate store from URL
  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    const urlParam = searchParams.get("pokemon");
    if (team.length === 0 && urlParam) {
      const ids = urlParam
        .split(",")
        .map(Number)
        .filter((n) => !isNaN(n) && n > 0)
        .slice(0, 3);
      if (ids.length > 0) {
        setTeam(ids);
      }
    }
  }, [searchParams, team.length, setTeam]);

  // Sync store → URL
  useEffect(() => {
    if (team.length > 0) {
      setSearchParams({ pokemon: team.join(",") }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  }, [team, setSearchParams]);

  const isLoading = results.some((r) => r.isFetching);
  const loadedPokemon = results
    .map((r) => r.data)
    .filter((d): d is PokemonDetail => !!d);

  // Find the single winner (highest value, no ties) for a list of values
  function findWinner(values: number[]): number | undefined {
    const max = Math.max(...values);
    const maxIndices = values.filter((v) => v === max);
    if (maxIndices.length !== 1) return undefined;
    return values.indexOf(max);
  }

  // Compute which pokemon has the highest value per stat (for highlighting)
  const statHighlights = useMemo(() => {
    if (loadedPokemon.length < 2) return new Map<string, number>();

    const highlights = new Map<string, number>();
    const statNames = loadedPokemon[0]?.stats.map((s) => s.stat.name) ?? [];

    for (const name of statNames) {
      const values = loadedPokemon.map(
        (p) => p.stats.find((s) => s.stat.name === name)?.base_stat ?? 0,
      );
      const winnerIdx = findWinner(values);
      if (winnerIdx !== undefined)
        highlights.set(name, loadedPokemon[winnerIdx].id);
    }

    // Total stats
    const totals = loadedPokemon.map((p) =>
      p.stats.reduce((sum, s) => sum + s.base_stat, 0),
    );
    const winnerIdx = findWinner(totals);
    if (winnerIdx !== undefined)
      highlights.set("total", loadedPokemon[winnerIdx].id);

    return highlights;
  }, [loadedPokemon]);

  const [copied, setCopied] = useState(false);

  function handleShare() {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  // Empty state
  if (team.length === 0 && !searchParams.get("pokemon")) {
    return (
      <div className="flex flex-col items-center gap-4 py-16">
        <p className="text-muted-foreground">Your team is empty.</p>
        <Button asChild>
          <Link to="/">Go to Discovery</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Your Team</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleShare}>
            {copied ? (
              <CheckIcon className="size-4" />
            ) : (
              <CopyIcon className="size-4" />
            )}
            {copied ? "Copied!" : "Share Team"}
          </Button>
          <Button asChild variant="ghost" size="sm">
            <Link to="/">← Discovery</Link>
          </Button>
        </div>
      </div>

      {isLoading && (
        <p className="text-center text-muted-foreground">
          Loading team data...
        </p>
      )}

      {!isLoading && (
        <div
          className={`grid gap-6 ${
            loadedPokemon.length === 1
              ? "grid-cols-1 max-w-md mx-auto"
              : loadedPokemon.length === 2
                ? "grid-cols-1 sm:grid-cols-2"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {loadedPokemon.map((pokemon) => {
            const artwork =
              pokemon.sprites.other["official-artwork"].front_default ??
              pokemon.sprites.front_default;
            const total = pokemon.stats.reduce(
              (sum, s) => sum + s.base_stat,
              0,
            );

            return (
              <Card key={pokemon.id}>
                <CardContent className="space-y-4">
                  <div className="flex flex-col items-center gap-2">
                    <img
                      src={artwork ?? undefined}
                      alt={pokemon.name}
                      className="size-32 object-contain"
                    />
                    <p className="text-xs text-muted-foreground">
                      #{String(pokemon.id).padStart(3, "0")}
                    </p>
                    <h2 className="text-lg font-bold capitalize">
                      {pokemon.name}
                    </h2>
                    <div className="flex gap-1">
                      {pokemon.types.map((t) => (
                        <TypeBadge key={t.type.name} typeName={t.type.name} />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    {pokemon.stats.map((s) => (
                      <StatBar
                        key={s.stat.name}
                        name={s.stat.name}
                        value={s.base_stat}
                        highlight={
                          statHighlights.get(s.stat.name) === pokemon.id
                        }
                      />
                    ))}

                    <div className="flex items-center gap-2 border-t pt-2">
                      <span className="w-10 text-xs font-medium text-muted-foreground">
                        TOT
                      </span>
                      <span
                        className={`w-8 text-right text-sm font-bold ${
                          statHighlights.get("total") === pokemon.id
                            ? "text-green-600"
                            : ""
                        }`}
                      >
                        {total}
                      </span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="w-full"
                      >
                        Remove
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Remove {pokemon.name}?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          This will remove {pokemon.name} from your team.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          variant="destructive"
                          onClick={() => removeFromTeam(pokemon.id)}
                        >
                          Remove
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
