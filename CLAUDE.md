# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Vue 3 + Vite web application using TypeScript. The project uses Bun as the package manager (not npm).

## Development Commands

```bash
# Install dependencies
bun install

# Start development server
bun dev

# Build for production
bun build

# Preview production build
bun preview

# Type checking
bun type-check

# Run all linters
bun lint

# Format code
bun format
```

## Architecture & Key Concepts

### Application Structure
- **Single Page Application** with Vue Router for client-side routing
- **Component-based architecture**: Views (`/views`) for pages, Components (`/components`) for reusable UI
- **Route lazy loading**: About page uses dynamic imports for code splitting
- **Path alias**: `@/` maps to `./src/` directory

### Technology Decisions
- **Build tool**: Vite with rolldown-vite for fast development and optimized builds
- **Type safety**: TypeScript with vue-tsc for .vue file type checking
- **Code quality**: Triple-layer linting with ESLint + Prettier + Oxlint
- **Package manager**: Bun (never use npm)

### Code Style & Formatting
- No semicolons
- Single quotes for strings
- 2-space indentation
- Max line length: 100 characters
- LF line endings

### Component Patterns
- Views are route-level components in `/src/views/`
- Reusable components in `/src/components/`
- Icons as individual Vue components in `/src/components/icons/`
- Router configuration in `/src/router/index.ts`

## Important Notes

- Avoid utility/helper functions - keep implementations simple and direct
- Never run the dev server unless explicitly needed
- The project is frontend-only with no backend integration
