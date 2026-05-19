# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Backend (Laravel)
- **Run all services**: `composer dev` (Runs server, queue, logs, and vite)
- **Run server**: `php artisan serve`
- **Run tests**: `php artisan test` or `vendor/bin/phpunit`
- **Run single test**: `php artisan test --filter NameOfTest`
- **Lint/Format (Pint)**: `./vendor/bin/pint`
- **Database Migrations**: `php artisan migrate`
- **Tinker (REPL)**: `php artisan tinker`

### Frontend (React/Vite)
- **Run dev server**: `npm run dev`
- **Build**: `npm run build`
- **Lint**: `npm run lint`
- **Format**: `npm run format`
- **Type Check**: `npm run types`

## Code Architecture

### High-Level Structure
- **Backend**: Standard Laravel 12 directory structure.
  - **Controllers**: `app/Http/Controllers` - Return `Inertia::render()` calls to serve React pages.
  - **Models**: `app/Models` - Eloquent models for database interaction.
  - **Routes**: `routes/web.php` for web/Inertia routes, `routes/api.php` for API endpoints.
  - **Middleware**: `app/Http/Middleware` - Includes `HandleInertiaRequests` for sharing data between Laravel and React.
- **Frontend**: Inertia.js 2.0 with React 19 and TypeScript.
  - **Pages**: `resources/js/pages` - Main page components rendered by Inertia.
  - **Components**: `resources/js/components` - Shared UI components, including `shadcn/ui` components.
  - **Layouts**: `resources/js/layouts` - Persistent layouts for pages.
  - **Styles**: `resources/css` - Uses Tailwind CSS 4.0.

### Key Architectural Patterns
- **Inertia.js**: Bridges the gap between Laravel and React. No client-side routing; Laravel handles all routing.
- **TypeScript**: Used throughout the frontend for type safety.
- **Shadcn/UI**: Foundational UI components used for building the interface.
- **Eloquent**: Primary ORM for database operations.
- **Vite**: Asset bundling and development server.
