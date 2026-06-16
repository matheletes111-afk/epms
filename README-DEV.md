# EPMS Technical Architecture & Developer Guide

This document outlines the technical architecture of the EPMS application and provides a step-by-step guide for developers to modify existing features or create new ones.

## 1. Project Overview

-   **Backend:** Laravel 12
-   **Frontend:** React
-   **Bridge:** Inertia.js
-   **Styling:** Vanilla CSS (expected)

This stack allows for a monolithic application structure where the backend (Laravel) controls routing and data provisioning, while the frontend (React) handles the user interface, all without the need for a separate API. Inertia.js acts as the glue, making it seamless to render React components from Laravel controllers.

## 2. Core Modules & Architecture

The application is organized into modules, with a clear convention for mapping routes to controllers and their corresponding React components. The primary location for frontend pages is `resources/js/Pages/`.

Here is a mapping of some core application modules:

| Module | Route (from `routes/web.php`) | Controller | React Component (in `resources/js/Pages/`) |
| :--- | :--- | :--- | :--- |
| **Authentication** | `/` | `web.php` closure | `auth/login` |
| **Dashboard** | `dashboard/{fiscal_year?}` | `DashboardController` | `dashboard.tsx` |
| **Agencies** | `agencies` (Resource) | `Admin\AgencyController` | `Admin/Agencies/Index.tsx`, `Admin/Agencies/Form.tsx` |
| **Users** | `users` (Resource) | `Admin\UserController` | `Admin/Users/Index.tsx`, `Admin/Users/Form.tsx` (Expected) |
| **Departments**| `departments` (Prefix) | `Admin\DepartmentController` | `Admin/Departments.tsx`, `Admin/DepartmentCreate.tsx` |
| **Financial Years** | `financial-years` (Prefix) | `Admin\FinancialYearController` | `Admin/FinancialYears/Index.tsx`, `Admin/FinancialYears/FinancialYearForm.tsx` |
| **Performance KPIs**| `performance-kpis` (Resource) | `PerformanceKpiController` | `Admin/PerformanceKpis/Index.tsx`, `Admin/PerformanceKpis/Form.tsx` (Expected) |
| **Strategy Plan** | `create-strategy-plan` | `Admin\StrategyPlanCreateController` | `Admin/KeyresultCreate.tsx` |

**Convention:**
-   Laravel routes are defined in `routes/web.php` and other files in that directory.
-   Controllers in `app/Http/Controllers/` handle the request logic.
-   The `Inertia::render()` method in a controller is used to render a React component and pass it props.
-   The first argument to `Inertia::render()` is the path to the React component in `resources/js/Pages/`. For example, `Inertia::render('Admin/Users/Index', ...)` maps to `resources/js/Pages/Admin/Users/Index.tsx`.

## 3. Workflow: Modifying an Existing Feature

Follow these steps to modify an existing feature. Let's use modifying the "Departments" list as an example.

### Step 1: Identify the Route
-   Look in `routes/web.php` for the URL you want to change.
-   For the departments list, you would find the `/departments` prefix group. The index route is `GET /`, which maps to the `index` method on `DepartmentController`.

```php
// routes/web.php

Route::prefix('departments')->group(function () {
    Route::get('/', [DepartmentController::class, 'index'])->name('departments.index');
    // ... other routes
});
```

### Step 2: Locate the Controller Logic
-   Open the controller file, in this case `app/Http/Controllers/Admin/DepartmentController.php`.
-   Find the corresponding method, `index()`.
-   This method is responsible for fetching data from the database and passing it to the frontend.

```php
// app/Http/Controllers/Admin/DepartmentController.php

public function index()
{
    // Logic to fetch departments
    $departments = MstDepartment::all();

    return Inertia::render('Admin/Departments', [
        'departments' => $departments
    ]);
}
```

### Step 3: Make Backend Changes (if necessary)
-   If you need to change the data being sent to the frontend (e.g., add a new data point, modify a query), do it here.
-   For example, to eager-load a relationship, you might change `MstDepartment::all()` to `MstDepartment::with('divisions')->get()`.
-   The data passed in the array to `Inertia::render()` will be available as props in the React component.

### Step 4: Find the React Component
-   The path passed to `Inertia::render()` tells you where to find the React file.
-   `Inertia::render('Admin/Departments', ...)` points directly to `resources/js/Pages/Admin/Departments.tsx`.

### Step 5: Make Frontend Changes
-   Open the `.tsx` file (e.g., `resources/js/Pages/Admin/Departments.tsx`).
-   The data passed from Laravel is available via `usePage().props`.
-   You can now modify the JSX, add new UI elements, or change how the data is displayed.

```tsx
// resources/js/Pages/Admin/Departments.tsx (simplified)
import { usePage } from '@inertiajs/react';

export default function Departments() {
    const { departments } = usePage().props;

    return (
        // JSX to render the list of departments
        <ul>
            {departments.map(dept => (
                <li key={dept.id}>{dept.name}</li>
            ))}
        </ul>
    );
}
```

### Step 6: Test Your Changes
-  Run the local development server (`npm run dev` or `vite`) to compile assets.
-  Run the Laravel development server (`php artisan serve`).
-  Navigate to the page in your browser and verify the changes.
-  Run any relevant automated tests. Feature and unit tests are located in the `tests/` directory.

## 4. Workflow: Creating a New Feature

Creating a new feature follows the same logic, but in a different order.

1.  **Create the Route:** Add a new route in `routes/web.php` that points to a new controller method.
2.  **Create the Controller Method:** Create the new method on a new or existing controller. Fetch any necessary data.
3.  **Create the React Component:** Create a new `.tsx` file in `resources/js/Pages/`.
4.  **Render from Controller:** In your new controller method, call `Inertia::render()` and point to your new React component, passing it the data it needs.
5.  **Build the UI:** Implement the UI in your new React component.
6.  **Add to Navigation:** If necessary, update the application's navigation menu to include a link to your new page. This is likely handled in a shared layout component.
7.  **Test:** Write new tests for your feature and run them.
