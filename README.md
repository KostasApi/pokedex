# Pokemon Team Builder

A React application for browsing Pokemon, viewing detailed stats, and building a team of up to 3 Pokemon with side-by-side comparison. Built with the [PokeAPI](https://pokeapi.co/).

## Setup

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Environment

Copy the example env file and adjust if needed:

```bash
cp .env.example .env
```

| Variable            | Description      | Default                     |
| ------------------- | ---------------- | --------------------------- |
| `VITE_API_BASE_URL` | PokeAPI base URL | `https://pokeapi.co/api/v2` |

### Running

```bash
npm run dev          # Start dev server (http://localhost:5173)
npm run build        # TypeScript check + production build
npm run lint         # Run ESLint
npm run format       # Format all files with Prettier
npm run format:check # Check formatting without writing
npm run test         # Run unit tests
npm run test:watch   # Run tests in watch mode
npm run preview      # Preview production build
```

### Git Hooks

[Husky](https://typicode.github.io/husky/) runs automated checks on git actions:

- **Pre-commit** — runs [lint-staged](https://github.com/lint-staged/lint-staged) (ESLint + Prettier on staged files)
- **Pre-push** — runs the full test suite

## Architecture

### Tech Stack

| Layer        | Technology                  |
| ------------ | --------------------------- |
| Framework    | React 18 + TypeScript       |
| Build        | Vite                        |
| Styling      | Tailwind CSS v4 + shadcn/ui |
| Server State | TanStack Query              |
| Client State | Zustand                     |
| HTTP         | Axios                       |
| Routing      | React Router v7             |
| Testing      | Vitest + Testing Library    |
| Formatting   | Prettier                    |
| Git Hooks    | Husky + lint-staged         |

### Layered Architecture

```
Pages/Components → Hooks → Service → Axios Client → PokeAPI
                    ↕
              Zustand Store
```

Each layer has a single responsibility. No layer skips another:

- **Axios client** (`lib/api.ts`) — single instance, base URL from env
- **Service** (`services/pokemon-service.ts`) — API call functions, returns typed data
- **Hooks** (`hooks/use-pokemon-*.ts`) — TanStack Query wrappers, caching and state
- **Components/Pages** — consume hooks, render UI
- **Store** (`stores/team-store.ts`) — Zustand store for team selection (max 3)

### Project Structure

```
src/
├── components/
│   ├── ui/                        # shadcn/ui generated components
│   ├── layout.tsx                 # App shell: sticky header + nav
│   ├── pokemon-card.tsx           # Grid card for discovery page
│   ├── type-badge.tsx             # Colored badge per pokemon type
│   └── stat-bar.tsx               # Progress bar for base stats
├── hooks/
│   ├── use-pokemon-list.ts        # Paginated list query
│   ├── use-pokemon-detail.ts      # Single pokemon query
│   ├── use-pokemon-types.ts       # Type list query
│   ├── use-pokemon-by-type.ts     # Pokemon filtered by type
│   └── use-team-details.ts        # Parallel queries for team page
├── lib/
│   ├── api.ts                     # Axios instance
│   ├── query-client.ts            # TanStack Query client config
│   ├── pokemon-utils.ts           # Helper functions (ID extraction, sprite URLs)
│   └── utils.ts                   # cn() utility (Tailwind class merging)
├── pages/
│   ├── discovery-page.tsx         # View 1: Browse + search + filter
│   ├── detail-page.tsx            # View 2: Pokemon stats + info
│   └── team-page.tsx              # View 3: Side-by-side comparison
├── services/
│   └── pokemon-service.ts         # PokeAPI service functions
├── stores/
│   └── team-store.ts              # Zustand team store (max 3)
├── types/
│   └── pokemon.ts                 # TypeScript interfaces for PokeAPI
├── test/
│   └── setup.ts                   # Vitest setup
├── App.tsx                        # Router configuration
├── main.tsx                       # Entry point + providers
└── index.css                      # Tailwind + shadcn theme
```

### Views

1. **Discovery** (`/`) — Paginated grid of 40 Pokemon per page. Search filters the visible page by name. Type dropdown fetches Pokemon of that type with client-side pagination. "Add to Team" toggle on each card (max 3).

2. **Detail** (`/pokemon/:id`) — Two-column layout with official artwork, types, height, weight, abilities (hidden distinguished), and 6 base stat progress bars with total.

3. **Team** (`/team?pokemon=1,25,6`) — Side-by-side comparison of 1-3 Pokemon. Stats are highlighted green for the highest value per category (no highlight on ties). URL is shareable — opening the link loads the same team.

## Testing

Tests focus on files with real logic, not thin framework wrappers:

```bash
npm run test
```

| Test File                          | What's Covered                                                          |
| ---------------------------------- | ----------------------------------------------------------------------- |
| `stores/team-store.test.ts`        | Max 3 enforcement, duplicate rejection, add/remove/clear/set operations |
| `services/pokemon-service.test.ts` | Correct URL construction, parameter passing, return values              |
| `lib/pokemon-utils.test.ts`        | ID extraction from PokeAPI URLs, sprite URL construction                |
