import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useTeamStore } from "@/stores/team-store";
import { getIdFromUrl, getSpriteUrl } from "@/lib/pokemon-utils";
import type { PokemonListItem } from "@/types/pokemon";

interface PokemonCardProps {
  pokemon: PokemonListItem;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const id = getIdFromUrl(pokemon.url);
  const { addToTeam, removeFromTeam, isInTeam, team } = useTeamStore();

  const inTeam = isInTeam(id);
  const teamFull = team.length >= 3;
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <Link to={`/pokemon/${id}`}>
      <Card className="transition-shadow hover:shadow-md">
        <CardContent className="flex flex-col items-center gap-2 p-4">
          <div className="relative size-24">
            {!imgLoaded && (
              <Skeleton className="absolute inset-0 rounded-full" />
            )}
            <img
              src={getSpriteUrl(id)}
              alt={pokemon.name}
              className={`size-24 object-contain transition-opacity ${imgLoaded ? "opacity-100" : "opacity-0"}`}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
            />
          </div>
          <span className="text-xs text-muted-foreground">
            #{String(id).padStart(3, "0")}
          </span>
          <h3 className="text-sm font-semibold capitalize">{pokemon.name}</h3>
          <div
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <Button
              size="xs"
              variant={inTeam ? "destructive" : "outline"}
              onClick={() => {
                if (inTeam) {
                  removeFromTeam(id);
                } else if (!teamFull) {
                  addToTeam(id);
                }
              }}
              disabled={!inTeam && teamFull}
            >
              {inTeam ? "Remove" : teamFull ? "Team Full" : "Add to Team"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
