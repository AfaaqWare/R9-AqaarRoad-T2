# Repository Guidelines

## Project Structure

This is a Next.js App Router application. Route entries and layouts belong in `src/app`; feature UI belongs in the corresponding `src/modules/<feature>` directory (`guest`, `auth`, `favorite`, or `user`). Keep reusable UI and cross-feature logic in `src/shared`, app-wide providers in `src/providers`, API infrastructure in `src/services`, translations in `src/messages`, and shared assets/design tokens in `src/assets` and `src/design-system`. Follow the existing feature-oriented structure; keep components with their feature and reuse shared components, hooks, services, and utilities where suitable.

## Implementation Conventions

Use TypeScript and follow the style of nearby files. Prettier is configured for two-space indentation, semicolons, double quotes, a 100-character print width, and Tailwind class sorting. Use the `@/*` alias for imports from `src`. Component files generally use PascalCase; follow the naming used in the surrounding module, including existing directory spellings. Use Tailwind CSS and existing design tokens for styling. Support Arabic RTL and English LTR, and use `next-intl` catalogs for user-facing text. Avoid unnecessary dependencies and new architectural patterns unless there is a clear project need.

## Development Checks

Use `npm run dev` for local development, `npm run lint` for ESLint, `npm run build` for a production build, and `npm run start` to serve that build. Run relevant lint/build checks when appropriate; there is no configured test script. Keep changes focused, preserve existing code and user work, and avoid unrelated modifications. Explain significant changes and the reason for them in your handoff.

## Next.js Documentation

Before modifying Next.js code, consult the relevant guide under `node_modules/next/dist/docs/` (resolve it from this repository, especially in a monorepo) and heed deprecation notices. The block below is maintained by `next dev`; verify its generator at `node_modules/next/dist/server/lib/generate-agent-files.js`. Do not remove the block, since doing so can recreate its changes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
