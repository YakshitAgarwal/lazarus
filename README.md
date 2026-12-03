# Lazarus

Paste a GitHub repository. Lazarus reads its markdown files, finds dead or broken links, and brings each one back with a saved copy from the Wayback Machine or a checked replacement.

## Layout

- `frontend/`: Next.js (TypeScript). The finished UI: home, live scan progress, report.
- `backend/`: Express (TypeScript). Source files hold instructions in comments; implement them stage by stage.

## Run the frontend now (no backend needed)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000 and choose "Watch a demo". The demo runs a simulated scan and shows a sample report, so you can work on the UI before the backend exists.

## Run both

```bash
npm run install:all
npm run dev:backend    # http://localhost:4000
npm run dev:frontend   # http://localhost:3000
```

Copy `frontend/.env.example` to `frontend/.env.local` and `backend/.env.example` to `backend/.env` first.

## Build order for the backend

1. `src/pipeline/repoFetcher.ts`, `linkExtractor.ts`, `linkChecker.ts` (stages 1 to 3)
2. `src/routes/scans.ts` and `src/events.ts` so the UI shows live progress
3. `src/db/*` to store scans and links
4. `archiveLookup.ts`, `aiSuggester.ts`, `reportBuilder.ts` (stages 4 to 6)

## License

MIT. See `LICENSE`.
