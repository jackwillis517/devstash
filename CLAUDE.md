# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Devstash
A developer knowledge hub for snippets, commands, prompts, notes, and files.

## Context Files
Read the following to get the full context of the project:
- @context/project-overview.md
- @context/coding-standards.md
- @context/ai-interaction.md
- @context/current-feature.md

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run lint` — run ESLint (flat config, eslint-config-next with core-web-vitals + typescript)

## Stack

- Next.js 16 (App Router) with React 19 and React Compiler enabled
- TypeScript (strict mode)
- Tailwind CSS v4 (via PostCSS)
- Path alias: `@/*` maps to `./src/*`

## Architecture

Standard Next.js App Router structure under `src/app/`. Root layout (`layout.tsx`) loads Geist and Geist Mono fonts. No API routes, additional pages, or external dependencies yet — this is a fresh scaffold.
