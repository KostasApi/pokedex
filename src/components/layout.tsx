import { Link, Outlet, useLocation } from "react-router-dom";
import { useTeamStore } from "@/stores/team-store";
import { cn } from "@/lib/utils";

export function Layout() {
  const team = useTeamStore((s) => s.team);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
          <Link to="/" className="text-xl font-bold">
            Pokedex
          </Link>
          <nav className="flex items-center gap-4">
            <Link
              to="/"
              className={cn(
                "text-sm font-medium transition-colors hover:text-foreground",
                location.pathname === "/"
                  ? "text-foreground"
                  : "text-muted-foreground",
              )}
            >
              Discovery
            </Link>
            <Link
              to="/team"
              className={cn(
                "text-sm font-medium transition-colors hover:text-foreground",
                location.pathname === "/team"
                  ? "text-foreground"
                  : "text-muted-foreground",
              )}
            >
              Team ({team.length}/3)
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
