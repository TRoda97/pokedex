# Pokédex

A Progressive Web App (PWA) Pokédex built for the Bloqit frontend engineering challenge.

**[Live Demo](https://pokedex-nu-navy.vercel.app/)** (Deployed on Vercel)

---

## Requirements

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) (v22.12.0)

---

## Getting Started

Clone the repository:

```bash
git clone https://github.com/TRoda97/pokedex <folder>
cd <folder>
```

Install the dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:5173](http://localhost:5173) with your browser to see the result.

> **Note:** The development server does not include the service worker or PWA features. To test offline support, run a production build:

```bash
npm run build && npm run preview
```

Run the tests:

```bash
npm run test
```

---

## Stack

| Technology | Reason |
|---|---|
| **Vite + React + TypeScript** | Fast DX, strong typing, industry standard for SPAs |
| **Tailwind CSS + Shadcn/ui** | Utility-first styling with accessible, unstyled components |
| **Zustand + persist** | Lightweight state management with localStorage persistence |
| **TanStack Query** | Data fetching, caching, and stale-while-revalidate strategy |
| **React Router v6** | Client-side routing |
| **vite-plugin-pwa + Workbox** | Service worker, offline support, and runtime caching |
| **Vitest + Testing Library** | Fast unit and component testing |

---

## Features

- 🔍 Browse all Pokémon with search by name or ID
- 🔽 Load More pagination
- ✅ Catch / Release Pokémon with confirmation and toast feedback
- 📒 Personal Pokédex with caught Pokémon
- 📊 Filter and sort by name, height, weight, type, and date caught
- 🗑️ Bulk remove with multi-select
- 📝 Add a personal note to each caught Pokémon
- 📋 Export Pokédex to CSV (respects active filters)
- 🔄 Toggle between Grid and Table view
- 📈 Progress overview in the header
- 📤 Share any Pokémon via Web Share API or clipboard fallback
- 📱 Responsive, mobile-first design
- 🌐 PWA with offline support via Workbox runtime caching
- ☝️ Scroll to top button

---

## Architecture Decisions

### Data fetching
TanStack Query is configured with a 24h `staleTime` aligned with PokéAPI's cache headers. Each Pokémon's details are fetched individually when its card is rendered, rather than prefetching all 1300+ Pokémon upfront. This keeps the initial load fast and network usage minimal.

### State management
Zustand with the `persist` middleware stores the user's Pokédex (caught Pokémon, notes, filters, view mode) in localStorage. This means the Pokédex survives page refreshes and browser restarts.

### Offline support
Workbox caches API responses and images at runtime using a `CacheFirst` strategy. The `cacheableResponse` option is used for GitHub-hosted images to override their short `max-age=300` cache headers, ensuring images remain available offline for 30 days after first load.

### SPA routing
A `vercel.json` rewrite rule redirects all routes to `index.html`, enabling direct URL access and shared links to work correctly.

---

## Testing

59 tests across 11 test files covering:
- Utility functions
- Zustand store
- Custom hooks (`usePokemonFilters`, `usePokedexFilters`, `useCatchPokemon`)
- Components (`PokemonCard`, `PokemonDetail`, `PokedexPage`, `ConfirmDialog`, `ProgressBar`, `ScrollToTop`)

---

## API

Data sourced from [PokéAPI](https://pokeapi.co/) — a free, open Pokémon RESTful API.
