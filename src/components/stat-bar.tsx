import { cn } from "@/lib/utils";

const STAT_MAX = 255;

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "ATK",
  defense: "DEF",
  "special-attack": "SpA",
  "special-defense": "SpD",
  speed: "SPD",
};

interface StatBarProps {
  name: string;
  value: number;
  highlight?: boolean;
}

export function StatBar({ name, value, highlight = false }: StatBarProps) {
  const percentage = Math.round((value / STAT_MAX) * 100);

  return (
    <div className="flex items-center gap-2">
      <span className="w-10 text-xs font-medium text-muted-foreground">
        {STAT_LABELS[name] ?? name}
      </span>
      <span
        className={cn(
          "w-8 text-right text-sm font-semibold",
          highlight && "text-green-600",
        )}
      >
        {value}
      </span>
      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-neutral-200">
        <div
          className={cn(
            "h-full rounded-full transition-all",
            highlight ? "bg-green-500" : "bg-neutral-700",
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
