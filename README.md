# Tempered E-commerce

A modern e-commerce platform built with a monorepo architecture.

## Project Structure

```
tempered-fe/
├── apps/
│   ├── admin/          # React 19 Admin Panel (Vite)
│   └── frontend/       # Next.js 16 Customer-facing App
├── packages/
│   ├── ui/            # Shared UI component library
│   ├── types/         # Shared TypeScript types
│   └── utils/         # Shared utility functions
```

## Tech Stack

- **Package Manager**: Bun
- **Monorepo**: Turborepo
- **Admin**: React 19 + Vite + TypeScript
- **Frontend**: Next.js 16 + TypeScript
- **Styling**: Tailwind CSS
- **State**: Zustand
- **Forms**: React Hook Form + Zod

## Getting Started

### Prerequisites

- Bun >= 1.0.0

### Installation

```bash
# Install dependencies
bun install

# Run both apps in development
bun dev

# Run admin only
bun dev:admin

# Run frontend only
bun dev:frontend
```

### Build

```bash
# Build all apps
bun build

# Build specific app
bun --filter admin build
bun --filter frontend build
```

## Development

- Admin Panel: http://localhost:5173
- Frontend: http://localhost:3000

## Project Organization

### Component Reusability

- Shared components live in `packages/ui`
- App-specific components in respective app directories
- All components are fully typed with TypeScript

### Feature-Based Structure

Each app uses feature-based organization:
- `features/[feature]/api/` - API calls
- `features/[feature]/hooks/` - Custom hooks
- `features/[feature]/store/` - State management
- `features/[feature]/types/` - TypeScript types

## Scripts

- `bun dev` - Start all apps
- `bun build` - Build all apps
- `bun lint` - Lint all packages
- `bun test` - Run tests
- `bun clean` - Clean build artifacts
