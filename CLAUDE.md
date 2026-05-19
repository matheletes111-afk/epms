# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Backend (Laravel)
- **Run all services**: `composer dev` (Runs server, queue listener, logs, and vite concurrently in one command)
- **Run server only**: `php artisan serve`
- **Run queue only**: `php artisan queue:listen --tries=1`
- **Run logs only**: `php artisan pail`
- **Run all tests**: `php artisan test` or `vendor/bin/phpunit`
- **Run single test**: `php artisan test --filter NameOfTest`
- **Lint/Format (Pint)**: `./vendor/bin/pint`
- **Database Migrations**: `php artisan migrate`
- **Database Seeding**: `php artisan db:seed`
- **Tinker (REPL)**: `php artisan tinker`

### Frontend (React/Vite)
- **Run dev server**: `npm run dev`
- **Build assets**: `npm run build`
- **Lint**: `npm run lint` (Runs ESLint with auto-fix)
- **Format**: `npm run format` (Runs Prettier write)
- **Format check**: `npm run format:check`
- **Type Check**: `npm run types` (Runs `tsc --noEmit`)

## Code Architecture

### High-Level Structure
- **Backend**: Laravel 12 application.
  - **Controllers**: `app/Http/Controllers` (Admin controllers in `app/Http/Controllers/Admin/`) - Standard controllers return Inertia pages, e.g., `Inertia::render('Admin/Assessments', [...])`.
  - **Models**: `app/Models` - Contains models related to Employee Performance & Integrity Management (e.g., `PerformanceObjective`, `PerformanceKpi`, `IntegrityProgram`, `Recommendation`).
  - **Routes**: `routes/web.php` for web and Inertia routes; `routes/auth.php` and `routes/settings.php` are required inside.
  - **Middleware**: `app/Http/Middleware/HandleInertiaRequests.php` shares global state with React.
- **Frontend**: Inertia.js 2.0 with React 19 and TypeScript.
  - **Pages**: `resources/js/pages` (Admin CRUD pages are located in `resources/js/pages/Admin/`).
  - **Components**: `resources/js/components` - Shared UI elements (including `shadcn/ui` in `resources/js/components/ui/`).
  - **Layouts**: `resources/js/layouts` - Contains `app-layout.tsx` (wraps sidebars, notifications) and sub-layouts.
  - **Styles**: `resources/css` - Uses Tailwind CSS 4.0.

### Key Architectural Patterns

#### 1. Dynamic Role-based Navigation
- Navigation items are listed in `resources/js/components/app-sidebar.tsx`.
- The user's role and loaded permissions (`role.permissions.menu` and `role.permissions.subMenu`) are shared globally via `HandleInertiaRequests.php`.
- The sidebar dynamically filters pages and sub-menus by normalizing and matching permission labels against the sidebar item titles.

#### 2. Global State & Flash Notifications
- Success and error messages are passed from Laravel redirects as flash sessions (e.g., `->with('success', '...')`).
- The `HandleInertiaRequests` middleware exposes these under `flash.success` and `flash.error`.
- The persistent wrapper `resources/js/layouts/app-layout.tsx` intercepts these flash properties via the Inertia `usePage().props` hook and triggers `react-toastify` popups automatically.

#### 3. Excel Import & Export Modules
- Many Admin modules (e.g., `InteractiveSessions`, `ThematicSessions`, `IntegrityPrograms`, `CSOManagement`, `BusinessIntegrity`) include participant submodules.
- These submodules feature import/export endpoints driven by `maatwebsite/excel` on the backend and file upload fields on the frontend.

#### 4. Laravel + Inertia Bridge
- Avoid client-side React routing. Standard routing is configured in `routes/web.php`.
- Form submissions use Inertia's `useForm` hook (`import { useForm } from '@inertiajs/react'`) to handle data binding, submit processing states, and validation errors automatically.
