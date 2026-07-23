# Agents

This project uses TanStack Start with file-based routing via TanStack Router.

## Stack
- TanStack Start + Router (file-based routing)
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui (Radix UI components)
- Vite
- Bun

## Project Structure
- `src/routes/` — file-based routes (auto-generates `routeTree.gen.ts`)
- `src/components/` — shared components
- `src/hooks/` — custom React hooks
- `src/lib/` — utilities (cn, etc.)
- `src/assets/` — static assets

## Commands
```bash
bun install       # install deps
bun run dev       # start dev server
bun run build     # production build
bun run lint      # lint
bun run format    # format
```
