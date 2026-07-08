# Task Plan

## Goal
Add login, per-user reading/journal history, and an admin backend to Arcana Mirror.

## Constraints
- Keep the existing LocalStorage guest flow working.
- Use Next.js 16 App Router conventions from local `node_modules/next/dist/docs/`.
- Avoid large new dependencies unless necessary.
- Protect admin/user data on the server, not only in the UI.
- Do not overwrite existing untracked user files.

## Plan
1. [complete] Explore current app structure, storage flow, Next auth docs, and git state.
2. [complete] Add a server-side auth/data layer with signed cookie sessions and file-backed persistence.
3. [complete] Add auth API routes and login/register pages.
4. [complete] Sync logged-in readings and journals through API routes while preserving guest LocalStorage.
5. [complete] Add admin dashboard and navigation affordances.
6. [complete] Update docs/todos and run validation.

## Validation
- `npm run lint` — passed with 0 errors and 5 pre-existing unused-import warnings.
- `npx vitest run` — passed, 2 files / 22 tests.
- `npm run build` — passed.
- Smoke test — default admin login, `/api/auth/me`, and `/admin` all returned 200.

## Errors Encountered
| Error | Attempt | Resolution |
| --- | --- | --- |
| `cbm/index_repository` timed out after 300s | Initial CBM indexing | `index_status` showed indexing completed, continued with graph status plus file reads. |
| `npm test -- --run` missing script | First test attempt | Used the installed test runner directly via `npx vitest run`. |
