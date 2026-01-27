# Repository Guidelines

## Project Structure & Module Organization
- `src/` holds the TypeScript source for the Chrome extension.
  - `src/background/` contains the service worker and API coordination.
  - `src/content/` contains content scripts for GoodReads pages.
  - `src/popup/` houses the extension UI.
  - `src/shared/` keeps shared types, constants, and storage helpers.
  - `src/utils/` contains cache and OpenAI integration helpers.
- `public/` and `icons/` store static assets copied to `dist/`.
- `dist/` is the build output; do not edit it manually.
- Root `manifest.json` is the extension manifest (generated/copied during build).

## Build, Test, and Development Commands
- `npm run dev` runs `esbuild` in watch mode for local development.
- `npm run build` creates a production bundle in `dist/`.
- `npm run typecheck` runs `tsc --noEmit` to verify types.

## Coding Style & Naming Conventions
- Use 2-space indentation and ES module imports (`import ... from`).
- Prefer `camelCase` for variables/functions and `PascalCase` for types/interfaces.
- Keep file names lowercase with hyphens (e.g., `service-worker.ts`).
- Follow the existing async/await patterns; avoid introducing new promise chains.
- No lint/format tooling is configured—keep changes consistent with current files.

## Testing Guidelines
- There are currently no automated tests or test runners in this repo.
- Use `npm run typecheck` as the baseline validation before opening a PR.
- If you add tests, document the runner and how to execute them in this file.

## Commit & Pull Request Guidelines
- Commit history uses Conventional Commits (`feat:`, `docs:`). Follow that style.
- PRs should include a concise summary, testing notes (e.g., `npm run typecheck`), and screenshots for popup/UI changes.
- Link related issues or feature requests when available.

## Security & Configuration Tips
- Never commit API keys; the extension stores them in Chrome’s secure storage.
- When testing locally, load the `dist/` folder via `chrome://extensions`.
