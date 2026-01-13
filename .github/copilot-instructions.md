# VelvetDrive - AI Coding Agent Instructions

## Project Overview
VelvetDrive (branded as "SoulDrive" in UI) is a cloud storage drive application built with the T3 Stack: Next.js 16 App Router, Drizzle ORM with SQLite, shadcn/ui components (New York style), and Tailwind CSS 4.

## Quick Start Commands
```bash
pnpm dev          # Start dev server
pnpm build        # Production build
pnpm lint         # Run ESLint

# Database operations (after schema changes in src/server/db/schema.ts)
npx drizzle-kit generate  # Generate migrations
npx drizzle-kit migrate   # Apply migrations
npx drizzle-kit studio    # Open database GUI
```

## Critical Architecture Patterns

### Path Aliases
**ALWAYS** use `~/*` for imports from `src/`:
```typescript
import { db } from "~/server/db"
import { Button } from "~/components/ui/button"
```
Never use relative paths like `../../server/db`.

### Database Layer (Drizzle ORM)
- Schema: [src/server/db/schema.ts](../src/server/db/schema.ts) - All table definitions
- Client: [src/server/db/index.ts](../src/server/db/index.ts) - libsql client with connection caching
- **Table naming convention**: All tables MUST be prefixed with `velvetdrive_` using `createTable` helper from schema.ts
- **Multi-project schema**: Uses `sqliteTableCreator((name) => velvetdrive_${name})` - never create raw tables with `sqliteTable()`

Example table creation:
```typescript
export const myTable = createTable(
  "my_table",  // Will become "velvetdrive_my_table"
  (d) => ({
    id: d.integer({ mode: "number" }).primaryKey({ autoIncrement: true }),
    // ... fields
  })
);
```

### ESLint Drizzle Rules (ENFORCED)
The project enforces database safety via `eslint-plugin-drizzle`:
- **NEVER** use `.delete()` without `.where()` clause
- **NEVER** use `.update()` without `.where()` clause
- These rules apply to both `db` and `ctx.db` objects

**Wrong:**
```typescript
await db.delete(posts);  // ERROR: Missing .where()
```

**Correct:**
```typescript
await db.delete(posts).where(eq(posts.id, id));
```

### Environment Variables
- Validation via `@t3-oss/env-nextjs` in [src/env.js](../src/env.js)
- Required: `DATABASE_URL` (SQLite path, default: `file:./db.sqlite`)
- Validation runs at build time; skip with `SKIP_ENV_VALIDATION=true`
- Server vars: imported as `env.VARIABLE_NAME`
- Client vars: prefix with `NEXT_PUBLIC_` and add to schema

### Component Architecture

**Client vs Server Components:**
- Server components by default (no directive needed)
- Use `"use client"` directive ONLY when needed (state, effects, browser APIs)
- Example: [src/app/page.tsx](../src/app/page.tsx) is client-side for interactivity; [src/app/layout.tsx](../src/app/layout.tsx) is server-side

**shadcn/ui Integration:**
- Pre-built components in [src/components/ui/](../src/components/ui/)
- Configuration: [components.json](../components.json) defines New York style, Lucide icons, and path aliases
- Custom app components in [src/components/](../src/components/)
- Use `cn()` utility from [src/lib/utils.ts](../src/lib/utils.ts) for className merging

**Current UI Structure:**
- Main page ([page.tsx](../src/app/page.tsx)): Client-side drive interface using mock data from [lib/mock-data.ts](../src/lib/mock-data.ts)
- Type definitions: `FileItem`, `FolderItem`, `DriveItem` in mock-data.ts define the file system structure
- Components: `Header`, `FileList`, `UploadModal` compose the drive UI

## TypeScript Standards
- Strict mode enabled with `noUncheckedIndexedAccess` - always check array access
- Use inline type imports: `import { type Foo } from "bar"`
- Unused variables prefix with `_` (e.g., `_geist` in layout.tsx)
- React types: `import type React from "react"` not `import React from "react"`

## Styling Conventions
- Tailwind CSS 4 with PostCSS plugin (`@tailwindcss/postcss`)
- Global styles: [src/styles/globals.css](../src/styles/globals.css)
- CSS variables for theming (neutral base color)
- Prettier auto-sorts Tailwind classes (`prettier-plugin-tailwindcss`)
- Use `className` not `class`

## Development Workflow

**Adding shadcn/ui components:**
```bash
npx shadcn@latest add <component-name>
```
Components install to `src/components/ui/` per [components.json](../components.json) config.

**Database schema changes:**
1. Modify [src/server/db/schema.ts](../src/server/db/schema.ts)
2. Run `npx drizzle-kit generate` to create migration
3. Run `npx drizzle-kit migrate` to apply
4. Use `npx drizzle-kit studio` to verify

**Current State:**
- Mock data phase: UI uses [src/lib/mock-data.ts](../src/lib/mock-data.ts) for file system simulation
- Schema includes example `posts` table - replace when implementing real file storage
- No authentication yet (planned feature in README)

## Package Manager
**ALWAYS use pnpm**, never npm or yarn. Workspace configured with [pnpm-workspace.yaml](../pnpm-workspace.yaml).

## Key Files Reference
- [src/app/layout.tsx](../src/app/layout.tsx): Root layout, Geist fonts, Vercel Analytics
- [src/app/page.tsx](../src/app/page.tsx): Main drive interface (client-side)
- [drizzle.config.ts](../drizzle.config.ts): Database config with `velvetdrive_*` table filter
- [components.json](../components.json): shadcn/ui config (New York style, Lucide icons)
- [CLAUDE.md](../CLAUDE.md): Extended development documentation
