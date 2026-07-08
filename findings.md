# Findings

## Project State
- Branch: `codex/add-tarot-card-images`.
- Existing untracked files before this task: `.codebase-memory/`, `.opencode/`, `start-dev.bat`, `start-dev.ps1`.
- Project uses Next.js `16.2.10`, React `19.2.4`, App Router, Tailwind CSS v4, Vitest, ESLint.

## Existing Storage Flow
- `lib/storage/index.ts` stores readings and journals in browser LocalStorage.
- `ReadingRecord` and `JournalEntry` already include optional `userId` fields.
- `/reading/shuffle` creates a reading locally, then routes to `/reading/result/[readingId]`.
- `/reading/result/[readingId]` loads the reading locally, calls `/api/interpret`, then saves interpretation and journal locally.
- `/history` lists, deletes, imports, exports, and clears local readings.

## Next.js 16 Docs Notes
- Authentication guide recommends separating authentication, session management, and authorization.
- Route Handlers are defined by `route.ts` under `app/` and are public endpoints, so they need server-side authorization checks.
- The auth guide recommends a Data Access Layer close to the data source; UI-only checks are insufficient.
- Cookies API is async in the docs examples.

## Implementation Decision
- Use a compact custom credentials flow with Node `crypto.scrypt` hashes and signed cookie sessions.
- Store data in `.data/arcana-auth-db.json` for local/self-hosted use, and add `.data/` to `.gitignore`.
- Seed or ensure an admin user from environment variables, with safe development defaults documented in `.env.example`.
- Preserve guest mode through LocalStorage; authenticated users sync records to server APIs.
