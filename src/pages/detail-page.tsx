import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TypeBadge } from "@/components/type-badge";
import { StatBar } from "@/components/stat-bar";
import { usePokemonDetail } from "@/hooks/use-pokemon-detail";
import { useTeamStore } from "@/stores/team-store";

export function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError } = usePokemonDetail(id);
  const { addToTeam, removeFromTeam, isInTeam, team } = useTeamStore();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-32" />
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-80" />
          <Skeleton className="h-80" />
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-destructive">
          Pokemon not found. The ID may be invalid.
        </p>
        <Button asChild variant="outline">
          <Link to="/">Back to Discovery</Link>
        </Button>
      </div>
    );
  }

  const artwork =
    data.sprites.other["official-artwork"].front_default ??
    data.sprites.front_default;
  const inTeam = isInTeam(data.id);
  const teamFull = team.length >= 3;
  const totalStats = data.stats.reduce((sum, s) => sum + s.base_stat, 0);

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm">
        <Link to="/">← Back to Discovery</Link>
      </Button>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardContent className="flex flex-col items-center gap-4 p-6">
            <img
              src={artwork ?? undefined}
              alt={data.name}
              className="size-56 object-contain"
            />
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                #{String(data.id).padStart(3, "0")}
              </p>
              <h1 className="text-2xl font-bold capitalize">{data.name}</h1>
            </div>
            <div className="flex gap-2">
              {data.types.map((t) => (
                <TypeBadge key={t.type.name} typeName={t.type.name} />
              ))}
            </div>

            <div className="flex gap-6 text-sm text-muted-foreground">
              <span>Height: {(data.height / 10).toFixed(1)} m</span>
              <span>Weight: {(data.weight / 10).toFixed(1)} kg</span>
            </div>

            {/* Abilities */}
            <div className="w-full space-y-2">
              <h2 className="text-sm font-semibold">Abilities</h2>
              <div className="flex flex-wrap gap-2">
                {data.abilities.map((a) => (
                  <span
                    key={a.ability.name}
                    className={`rounded-md border px-2 py-1 text-xs capitalize ${
                      a.is_hidden ? "border-dashed text-muted-foreground" : ""
                    }`}
                  >
                    {a.ability.name}
                    {a.is_hidden && (
                      <span className="ml-1 text-[10px]">(hidden)</span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <Button
              variant={inTeam ? "secondary" : "default"}
              onClick={() => {
                if (inTeam) {
                  removeFromTeam(data.id);
                } else {
                  addToTeam(data.id);
                }
              }}
              disabled={!inTeam && teamFull}
              className="w-full"
            >
              {inTeam ? "Remove from Team" : "Add to Team"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-4 p-6">
            <h2 className="text-lg font-semibold">Base Stats</h2>
            <div className="space-y-3">
              {data.stats.map((s) => (
                <StatBar
                  key={s.stat.name}
                  name={s.stat.name}
                  value={s.base_stat}
                />
              ))}
            </div>
            <div className="flex items-center gap-2 border-t pt-3">
              <span className="w-10 text-xs font-medium text-muted-foreground">
                TOT
              </span>
              <span className="w-8 text-right text-sm font-bold">
                {totalStats}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
