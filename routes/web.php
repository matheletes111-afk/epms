<?php

use App\Http\Controllers\Admin\AgencyNiaScoreController;
use App\Http\Controllers\Admin\AssessmentController;
use App\Http\Controllers\Admin\BusinessIntegrityController;
use App\Http\Controllers\Admin\CorruptionIndexDataSourceController;
use App\Http\Controllers\Admin\CorruptionRiskManagementRecordController;
use App\Http\Controllers\Admin\CourseController;
use App\Http\Controllers\Admin\CsoManagementController;
use App\Http\Controllers\Admin\DepartmentController;
use App\Http\Controllers\Admin\DivisionController;
use App\Http\Controllers\Admin\FinancialYearController;
use App\Http\Controllers\Admin\HRstrengthcontroller;
use App\Http\Controllers\Admin\IntegrityProgramController;
use App\Http\Controllers\Admin\InteractiveSessionController;
use App\Http\Controllers\Admin\JournalsPublishedController;
use App\Http\Controllers\Admin\KeyResultController;
use App\Http\Controllers\Admin\KpisController;
use App\Http\Controllers\Admin\MediaIntegrityController;
use App\Http\Controllers\Admin\MenuController;
use App\Http\Controllers\Admin\ModerationsController;
use App\Http\Controllers\Admin\NationalIntegrityAssessmentController;
use App\Http\Controllers\Admin\ObjectiveController;
use App\Http\Controllers\Admin\OIPImplementationController;
use App\Http\Controllers\Admin\PerformanceObjectiveController;
use App\Http\Controllers\Admin\PerformanceStatusScaleController;
use App\Http\Controllers\Admin\ResearchReportController;
use App\Http\Controllers\Admin\ScopingStudiesController;
use App\Http\Controllers\Admin\StrategyPlanCreateController;
use App\Http\Controllers\Admin\StrategyReviewController;
use App\Http\Controllers\Admin\StrategyUpdateController;
use App\Http\Controllers\Admin\SubjectController;
use App\Http\Controllers\Admin\SubMenuController;
use App\Http\Controllers\Admin\SystemStudyController;
use App\Http\Controllers\Admin\ThematicSessionsController;

use App\Http\Controllers\Admin\TrainingOfTrainersController;
use App\Http\Controllers\BudgetController;
use App\Http\Controllers\BudgetStatusController;
use App\Http\Controllers\BudgetUtilizationController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DepartmentBudgetUtilizationController;
use App\Http\Controllers\DepartmentPerformanceController;
use App\Http\Controllers\FiveYearPlanController;
use App\Http\Controllers\GenerateReportController;
use App\Http\Controllers\PerformanceDashboardController;
use App\Http\Controllers\PerformanceDashboardStatusController;
use App\Http\Controllers\PerformanceKeyresultController;
use App\Http\Controllers\PerformanceKpiController;
use App\Http\Controllers\PerformanceKpiUpdateController;
use App\Http\Controllers\PerformanceReviewController;
use App\Http\Resources\KeyresultResource;
use App\Http\Resources\ObjectiveResource;
use App\Models\Keyresult;
use App\Models\Objectives;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\PerformanceReviewApprovalController;
use App\Http\Controllers\CorruptionIndexScoreController;
use App\Http\Controllers\InteractiveSessionRecordController;

use App\Http\Controllers\Admin\InteractiveSessionParticipantController;
use App\Http\Controllers\Admin\ThematicSessionParticipantController;
use App\Http\Controllers\Admin\IntegrityProgramParticipantController;


use App\Http\Controllers\Admin\MediaParticipantController;
use App\Http\Controllers\Admin\CsoParticipantController;
use App\Http\Controllers\Admin\BusinessParticipantController;
use App\Http\Controllers\Admin\TrainingParticipantController;
use App\Http\Controllers\Admin\TrainingOfTrainerController;
use App\Http\Controllers\Admin\ELearningParticipantController;
use App\Http\Controllers\Admin\ClubMembersParticipantController;
use App\Http\Controllers\Admin\RecommendationController;
use App\Http\Controllers\Admin\AgencyController;

Route::get('/', function () {
    return Inertia::render('auth/login');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    // Route::get('dashboard', function () {
    //     return Inertia::render('dashboard');
    // })->name('dashboard');

    Route::get('dashboard/{fiscal_year?}', [DashboardController::class, 'performanceChart'])->name('dashboard');
    Route::resource('five-year-plans', FiveYearPlanController::class);

    Route::resource('kpis', KpisController::class);
    Route::resource('objectives', ObjectiveController::class);
    Route::resource('keyresults', KeyResultController::class);
    Route::resource('strategy-update', StrategyUpdateController::class);
    Route::get('create-strategy-plan', [StrategyPlanCreateController::class, 'create'])->name('create-strategy-plan');
    Route::put('strategys-update/{id}', [StrategyUpdateController::class, 'updateStrategy'])->name('strategys.update');
    Route::put('strategys-review/{id}', [StrategyReviewController::class, 'updateStrategyReview'])->name('strategys.review.update');
    Route::get('strategy-review/{id}', [StrategyReviewController::class, 'show'])->name('strategys.review.show');


    // Performance Objectives CRUD Routes
    Route::resource('performance-objectives', PerformanceObjectiveController::class);

    // routes/web.php
    Route::resource('performance-keyresults', PerformanceKeyresultController::class);

    Route::bind('designation', function ($value) {
        return \App\Models\Designation::withoutGlobalScopes()->findOrFail($value);
    });

    Route::resource('designations', \App\Http\Controllers\Admin\DesignationController::class);
    Route::post('designations/{designation}/toggle-status', [\App\Http\Controllers\Admin\DesignationController::class, 'toggleStatus'])->name('designations.toggle-status');

    Route::resource('roles', \App\Http\Controllers\Admin\RoleController::class);
    Route::resource('permissions', \App\Http\Controllers\Admin\PermissionController::class);
    Route::get('role-to-permission/{id}', [App\Http\Controllers\Admin\PermissionController::class, 'rolePermissionNew'])->name('role.to.permission.new');
    Route::post('role-to-permission/permission-bulk-save', [App\Http\Controllers\Admin\PermissionController::class, 'bulkSave'])->name('permissions.bulkSave');
    Route::post('role-to-permission/copy', [App\Http\Controllers\Admin\PermissionController::class, 'copyPermissions'])->name('permissions.copy');

    Route::resource('menus', MenuController::class);
    Route::resource('submenus', SubMenuController::class);


    Route::resource('users', \App\Http\Controllers\Admin\UserController::class);
    Route::post('users/{user}/toggle-status', [\App\Http\Controllers\Admin\UserController::class, 'toggleStatus'])->name('users.toggle-status');

    // Department Routes
    Route::prefix('departments')->group(function () {
        Route::get('/', [DepartmentController::class, 'index'])->name('departments.index'); // List all departments
        Route::get('/create', [DepartmentController::class, 'create'])->name('departments.create'); // Show create form
        Route::post('/', [DepartmentController::class, 'store'])->name('departments.store'); // Store new department
        Route::get('/{department}', [DepartmentController::class, 'show'])->name('departments.show'); // Show a specific department
        Route::get('/{department}/edit', [DepartmentController::class, 'edit'])->name('departments.edit'); // Show edit form
        Route::put('/{department}', [DepartmentController::class, 'update'])->name('departments.update'); // Update a department
        Route::delete('/{department}', [DepartmentController::class, 'destroy'])->name('departments.destroy'); // Delete a department
    });

    Route::prefix('assessments')->group(function () {
        Route::get('/', [AssessmentController::class, 'index'])->name('assessments.index');
        Route::get('/create', [AssessmentController::class, 'create'])->name('assessments.create');
        Route::post('/', [AssessmentController::class, 'store'])->name('assessments.store');
        Route::get('/{assessment}', [AssessmentController::class, 'show'])->name('assessments.show');
        Route::get('/{assessment}/edit', [AssessmentController::class, 'edit'])->name('assessments.edit');
        Route::put('/{assessment}', [AssessmentController::class, 'update'])->name('assessments.update');
        Route::delete('/{assessment}', [AssessmentController::class, 'destroy'])->name('assessments.destroy');
    });
    Route::get('/export-data', [AssessmentController::class, 'exportindex'])->name('assessments.exportdata');
    Route::get('/assesment-export', [AssessmentController::class, 'export'])->name('assessment.export');

    //    Route::get('/dashboard/agency-performance', [DashboardController::class, 'agencyPerformanceStatus'])
//     ->name('dashboard.agency-performance');

    // Route::get('/dashboard/detailed-performance', [DashboardController::class, 'detailedPerformanceStatus'])
//     ->name('dashboard.detailed-performance');

    // Performance Dashboard Routes
    Route::prefix('dashboard/agency-performance')->group(function () {
        Route::get('/strategy', [DashboardController::class, 'agencyPerformanceStatus'])->name('agency.performance.strategy');
        Route::get('/performance', [PerformanceDashboardStatusController::class, 'agencyPerformanceStatus'])->name('agency.performance.performance');
        Route::get('/strategy/detailed', [DashboardController::class, 'detailedPerformanceStatus'])->name('agency.performance.detailed.strategy');
        Route::get('/performance/detailed', [PerformanceDashboardStatusController::class, 'detailedPerformanceStatus'])->name('agency.performance.detailed.performance');
    });

    // Department Performance Routes
    Route::prefix('dashboard/department-performance')->group(function () {
        Route::get('/', [DepartmentPerformanceController::class, 'departmentPerformanceStatusOptimized'])
            ->name('department.performance');

        Route::get('/department/{departmentId}', [DepartmentPerformanceController::class, 'departmentDetail'])
            ->name('department.performance.detail');

        Route::get('/department/{departmentId}/division/{divisionId}', [DepartmentPerformanceController::class, 'departmentDetail'])
            ->name('division.performance.detail');
    });

    // Budget Routes
    Route::prefix('budget')->group(function () {
        Route::get('/create', [BudgetController::class, 'create'])->name('budget.create');
        Route::post('/', [BudgetController::class, 'store'])->name('budget.store');
        Route::get('/', [BudgetController::class, 'index'])->name('budget.index');
        Route::get('/department-budgets', [BudgetController::class, 'getDepartmentBudgets'])->name('budget.department');
        Route::delete('/{id}', [BudgetController::class, 'destroy'])->name('budget.destroy');
    });

    // Budget Utilization Routes
    Route::prefix('budget-utilization')->group(function () {
        Route::get('/create', [BudgetUtilizationController::class, 'create'])->name('budget.utilization.create');
        Route::get('/budgets', [BudgetUtilizationController::class, 'getBudgetsByFiscalYear'])->name('budget.utilization.budgets');
        Route::post('/', [BudgetUtilizationController::class, 'store'])->name('budget.utilization.store');
        Route::get('/', [BudgetUtilizationController::class, 'index'])->name('budget.utilization.index');
    });

    // Budget Status Routes
    Route::prefix('budget-status')->group(function () {
        Route::get('/', [BudgetStatusController::class, 'index'])->name('budget.status.index');
        Route::get('/export', [BudgetStatusController::class, 'exportExcel'])->name('budget.status.export');
    });

    // Department Budget Utilization Routes
    Route::prefix('department-budget-utilization')->group(function () {
        Route::get('/', [DepartmentBudgetUtilizationController::class, 'index'])->name('department.budget.utilization.index');
        Route::get('/export', [DepartmentBudgetUtilizationController::class, 'exportExcel'])->name('department.budget.utilization.export');
    });

    Route::prefix('divisions')->group(function () {
        Route::get('/', [DivisionController::class, 'index'])->name('admin.divisions.index'); // List all divisions
        Route::get('/create', [DivisionController::class, 'create'])->name('admin.divisions.create'); // Show create form
        Route::post('/', [DivisionController::class, 'store'])->name('admin.divisions.store'); // Store new division
        Route::get('/{division}/edit', [DivisionController::class, 'edit'])->name('admin.divisions.edit'); // Show edit form
        Route::put('/{division}', [DivisionController::class, 'update'])->name('admin.divisions.update'); // Update a division
        Route::delete('/{division}', [DivisionController::class, 'destroy'])->name('admin.divisions.destroy'); // Delete a division
    });


    Route::prefix('financial-years')->group(function () {
        Route::get('/', [FinancialYearController::class, 'index'])->name('admin.financial-years.index');
        Route::get('/create', [FinancialYearController::class, 'create'])->name('admin.financial-years.create');
        Route::post('/', [FinancialYearController::class, 'store'])->name('admin.financial-years.store');
        Route::get('/{financialYear}', [FinancialYearController::class, 'show'])->name('admin.financial-years.show');
        Route::get('/{financialYear}/edit', [FinancialYearController::class, 'edit'])->name('admin.financial-years.edit');
        Route::put('/{financialYear}', [FinancialYearController::class, 'update'])->name('admin.financial-years.update');
        Route::delete('/{financialYear}', [FinancialYearController::class, 'destroy'])->name('admin.financial-years.destroy');
    });

    Route::get('/objectives/by-plan/{five_year_plan_id}', [KeyResultController::class, 'getObjectivesByPlan'])
        ->name('objectives.by-plan');


    Route::get('/keyresults-list/{objectiveId}', function ($objectiveId) {
        return Keyresult::where('objective_id', $objectiveId)
            ->select('id', 'key_result as name')
            ->get();
    });

    Route::get('/financial-years/by-plan/{planId}', [PerformanceObjectiveController::class, 'getFinancialYearsByPlan'])
        ->name('financial-years.by-plan');

    Route::get('/departments/by-plan-year', [PerformanceKpiController::class, 'getDepartmentsByPlanYear'])
        ->name('departments.by-plan-year');

    Route::get('/divisions/by-department/{departmentId}', [PerformanceKpiController::class, 'getDivisionsByDepartment'])
        ->name('divisions.by-department');

    Route::get('/key-results/by-plan/{planId}', [PerformanceObjectiveController::class, 'getKeyResultsByPlan'])
        ->name('key-results.by-plan');
    Route::get('/key-results/by-objective/{planId}/{obj}', [PerformanceObjectiveController::class, 'getKeyResultsByObjective'])
        ->name('key-results.by-objective');

    // routes/web.php
    Route::get('/kpis/by-keyresult/{planId}/{objectiveId}/{keyResultId}', [PerformanceObjectiveController::class, 'getKPIsByKeyResult'])
        ->name('kpis.by-keyresult');

    Route::get('/performance/key-results/by-plan/{planId}', [PerformanceKeyresultController::class, 'getKeyResultsByPlanPerformance'])
        ->name('performance.key-results.by-plan');

    Route::get('/performance/key-results/by-objective/{objectiveId}', [PerformanceKpiController::class, 'getKeyResultsByobjectivePerformance'])
        ->name('performance.key-results.by-objective');
    Route::get('/performance-plans', [PerformanceKpiController::class, 'showPerformancePlans'])
        ->name('performance.plans');

    Route::get('/performance-plans-approval', [PerformanceKpiController::class, 'performancePlanApproval'])
        ->name('performance.plans.approval');


    // routes/web.php
    Route::resource('performance-kpis', PerformanceKpiController::class);
    Route::post('performance-kpis/{performanceKpi}/review', [PerformanceKpiController::class, 'review'])
        ->name('performance-kpis.review');

    Route::get('performance-kpis/by-performance-keyresult/{performance_keyresult}', [PerformanceDashboardController::class, 'getPerformanceKpisByPerformanceKeyresult'])->name('performance-kpis.by-performance-keyresult');

    // Dashboard routes
    Route::prefix('performance-dashboard')->group(function () {
        // Main dashboard entry point
        Route::get('/', [PerformanceDashboardController::class, 'index'])
            ->name('performance.dashboard.index');

        // Tab-specific routes
        Route::get('/objectives', [PerformanceDashboardController::class, 'objectivesIndex'])
            ->name('performance.dashboard.objectives.index');

        Route::get('/keyresults', [PerformanceDashboardController::class, 'keyResultsIndex'])
            ->name('performance.dashboard.keyresults.index');

        Route::get('/kpis', [PerformanceDashboardController::class, 'kpisIndex'])
            ->name('performance.dashboard.kpis.index');
    });

    Route::post('/performance-kpis/submit-for-approval', [PerformanceDashboardController::class, 'submitForApproval'])
        ->name('performance-kpis.submit-for-approval');

    Route::get('/performance-objectives/approval/{department_id}/{division_id}', [PerformanceObjectiveController::class, 'approval'])
        ->name('performance-objectives.approval');

    Route::get('performance-kpis/review-submitted/{performanceKpi}/{department_id}/{division_id}/{plan_id}/{financial_year_id}', [PerformanceKpiController::class, 'reviewSubmitted'])
        ->name('performance-kpis.review.submitted');

    Route::post('performance-kpis/review-submitted/with-status', [PerformanceKpiController::class, 'reviewSubmittedWithStatus'])
        ->name('performance-kpis.submit-review');


    Route::get('performance-update', [PerformanceKpiUpdateController::class, 'index'])
        ->name('performance-update.index');

    Route::get('performance-status', [PerformanceKpiUpdateController::class, 'status'])
        ->name('performance.status');

    Route::resource('hr-strengths', HRstrengthcontroller::class);

    Route::get('get-total-employees/{department_id}/{division_id}', [ModerationsController::class, 'getEmployeeByDepartDivsion'])
        ->name('getemployee.depart.division');


    Route::resource('moderations', ModerationsController::class);

    Route::get('performance-kpis/{kpi}/update', [PerformanceKpiUpdateController::class, 'show'])
        ->name('performance-kpis.update.show');
    Route::post('performance-kpis/{performance_kpis_id}/update-save', [PerformanceKpiUpdateController::class, 'update'])
        ->name('performance-kpis.update.save');


    Route::get('performance-review', [PerformanceReviewController::class, 'index'])
        ->name('performance-review.index');

    Route::get('performance-kpis/{kpi}/review', [PerformanceReviewController::class, 'show'])
        ->name('performance-kpis.review.show');

    Route::post('performance-kpis/{performance_kpis_id}/review-save', [PerformanceReviewController::class, 'review'])
        ->name('performance-kpis.review.save');



    //approval
    Route::get('performance-review-approval', [PerformanceReviewApprovalController::class, 'index'])
        ->name('performance-review.approval.index');

    Route::get('/performance-objectives/review/approval/{department_id}/{division_id}', [PerformanceReviewApprovalController::class, 'approval'])
        ->name('performance-objectives.review.approval');

    Route::get('performance-kpis/review-approval-submitted/{performanceKpi}/{department_id}/{division_id}/{plan_id}/{financial_year_id}/{performanceReviewType}', [PerformanceReviewApprovalController::class, 'reviewSubmitted'])
        ->name('performance-kpis.review.approval.submitted');

    Route::post('performance-kpis/review-approval-submitted/with-status', [PerformanceReviewApprovalController::class, 'reviewSubmittedWithStatus'])
        ->name('performance-kpis.approval.submit-review');

    Route::get('/strategy-plans/report/generate', [GenerateReportController::class, 'index'])
        ->name('strategy-plans.report.index');

    Route::get('/strategy-plans/details-with-pie/generate', [GenerateReportController::class, 'StreategyPlanReportDetailsWithPie'])
        ->name('strategy-plans.report.plan.details.pie');

    Route::get('/performance-plans/report/generate', [GenerateReportController::class, 'PerformanceReportIndex'])
        ->name('performance-plans.report.index');

    Route::get('/performance-plans/details-with-pie/generate', [GenerateReportController::class, 'PerformanceReportDetailsWithPIe'])
        ->name('performance-plans.report.plan.details.pie');

    Route::get('/strategy-plans/report/generate/{department_id}/{division_id}', [GenerateReportController::class, 'StrategyPlanGenerate'])
        ->name('strategy-plans.report.generate');

    Route::resource('performance-status-scales', PerformanceStatusScaleController::class);

    Route::resource('national-integrity-assessments', NationalIntegrityAssessmentController::class);
    Route::resource('journals-published', JournalsPublishedController::class);

    Route::resource('scoping-studies', ScopingStudiesController::class);

    Route::resource('corruption-index', CorruptionIndexScoreController::class);

    // Route::resource('interactive-session-records', InteractiveSessionRecordController::class);

    Route::resource('integrity-programs', IntegrityProgramController::class);

    Route::resource('courses', CourseController::class);

    Route::resource('system-studies', SystemStudyController::class);

    Route::resource('oip-implementations', OIPImplementationController::class);

    Route::resource('training-of-trainers', TrainingOfTrainersController::class);
    Route::resource('corruption-index-data-sources', CorruptionIndexDataSourceController::class);
    Route::resource('corruption-risk-management', CorruptionRiskManagementRecordController::class);

    Route::resource('interactive-sessions', InteractiveSessionController::class);

    Route::resource('thematic-sessions', ThematicSessionsController::class);
    Route::resource('subjects', SubjectController::class);

    Route::resource('business-integrities', BusinessIntegrityController::class)->except(['index', 'create', 'store', 'show', 'update', 'destroy', 'edit']);
    Route::resource('cso-management', CsoManagementController::class);

    Route::resource('media-integrities', MediaIntegrityController::class);

    Route::resource('agency-nia-scores', AgencyNiaScoreController::class);
});

Route::get(
    '/performance/objectives/by-plan/{planId}/{financial_year}',
    [PerformanceDashboardController::class, 'getPerformanceObjectivesByPlanYear']
)
    ->name('performance.objectives.by-plan-year');

// routes/web.php
Route::get('/objectives-data/filtered', [PerformanceDashboardController::class, 'getFilteredObjectives'])
    ->name('objectives.data.filtered');

// routes/web.php
Route::get('/performance-key-results/by-objective/{objectiveId}', [PerformanceDashboardController::class, 'getKeyPerformanceResultsByObjective'])
    ->name('key-results.data.by-objective');


Route::get('/admin/reports/strategy-plan/excel', [GenerateReportController::class, 'exportExcel'])->name('admin.reports.strategy-plan.excel');
Route::get('/admin/reports/strategy-plan/pdf', [GenerateReportController::class, 'exportPDF'])->name('admin.reports.strategy-plan.pdf');

Route::get('/admin/reports/strategy-plan-with-pie/excel', [GenerateReportController::class, 'exportStrategyPlanWithPieExcel'])->name('admin.reports.strategy-plan-with-pie.excel');
Route::get('/admin/reports/strategy-plan-with-pie/pdf', [GenerateReportController::class, 'exportStrategyPlanWithPiePdf'])->name('admin.reports.strategy-plan-with-pie.pdf');

Route::get('/admin/reports/performance-plan/excel', [GenerateReportController::class, 'exportPerformancePlanExcel'])->name('admin.reports.performance-plan.excel');
Route::get('/admin/reports/performance-plan/pdf', [GenerateReportController::class, 'downloadPerformancePlanPdf'])->name('admin.reports.performance-plan.pdf');

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';

/*Route::prefix('admin')->name('admin.')->middleware(['auth'])->group(function () {
    Route::get('participants', [InteractiveSessionsParticipantController::class, 'index'])->name('participants.index');


    Route::get('participants/create', [InteractiveSessionsParticipantController::class, 'create'])->name('participants.create');
    Route::post('participants', [InteractiveSessionsParticipantController::class, 'store'])->name('participants.store');
    Route::get('participants/{participant}/edit', [InteractiveSessionsParticipantController::class, 'edit'])->name('participants.edit');
    Route::put('participants/{participant}', [InteractiveSessionsParticipantController::class, 'update'])->name('participants.update');
    Route::delete('participants/{participant}', [InteractiveSessionsParticipantController::class, 'destroy'])->name('participants.destroy');

    Route::post('participants/import', [InteractiveSessionsParticipantController::class, 'importExcel'])->name('participants.import');
    Route::get('participants/download-template', [InteractiveSessionsParticipantController::class, 'downloadTemplate'])->name('participants.download-template');
});*/


Route::prefix('admin/interactive-sessions/{session}')->name('interactive-sessions.participants.')->group(function () {
    Route::get('participants', [InteractiveSessionParticipantController::class, 'index'])->name('index');
    Route::get('participants/create', [InteractiveSessionParticipantController::class, 'create'])->name('create');
    Route::post('participants', [InteractiveSessionParticipantController::class, 'store'])->name('store');
    Route::delete('participants/{id}', [InteractiveSessionParticipantController::class, 'destroy'])->name('destroy');

    // ✅ Add these two routes:
    Route::post('participants/import', [InteractiveSessionParticipantController::class, 'import'])->name('import');
    Route::get('participants/export', [InteractiveSessionParticipantController::class, 'export'])->name('export');
});






Route::prefix('admin/thematic-sessions/{session}/participants')
    ->name('thematic-sessions.participants.')
    ->group(function () {
        Route::get('/', [ThematicSessionParticipantController::class, 'index'])->name('index');

        // Import (needs both session and thematicSession)
        Route::post('/import/{thematicSession}', [ThematicSessionParticipantController::class, 'import'])
            ->name('import');

        // Export for a session
        Route::get('/export', [ThematicSessionParticipantController::class, 'export'])
            ->name('export');

        // Correct, compact destroy route under the same prefix
        // URL: /admin/thematic-sessions/{session}/participants/{thematicSession}/{participant}
        Route::delete('/{thematicSession}/{participant}', [ThematicSessionParticipantController::class, 'destroy'])
            ->name('destroy');
    });





/*Route::prefix('admin')->name('admin.')->middleware(['auth'])->group(function () {
    Route::resource('thematic-participants', ThematicSessionParticipantController::class)->except(['show']);
    Route::post('thematic-participants-import', [ThematicSessionParticipantController::class, 'import'])->name('thematic-participants.import');
    Route::get('thematic-participants/download-template', [ThematicSessionParticipantController::class, 'downloadTemplate'])->name('thematic-participants.download-template');
});*/

Route::prefix('admin')->name('admin.')->middleware(['auth'])->group(function () {
    Route::get('/{mediaIntegrity}/participants', [MediaParticipantController::class, 'index'])->name('participants.index');
    Route::post('/{mediaIntegrity}/participants/import', [MediaParticipantController::class, 'import'])->name('participants.import');
    Route::get('/{mediaIntegrity}/participants/export', [MediaParticipantController::class, 'export'])->name('participants.export');
    Route::get('/mediaIntegrity/participants-delete/{id}', [MediaParticipantController::class, 'delete'])->name('participants.index.delete.participant');
});


Route::prefix('admin')->name('admin.')->middleware(['auth'])->group(function () {
    Route::resource('cso-participants', CsoParticipantController::class)->except(['show']);

    Route::get('get-cso-participants/{id}', [CsoParticipantController::class, 'getCsoParticipants'])->name('get.cso.participants');


    Route::post('cso-participants/import', [CsoParticipantController::class, 'import'])->name('cso-participants.import');
    Route::get('cso-participants/download-template', [CsoParticipantController::class, 'downloadTemplate'])->name('cso-participants.download-template');
});


/*Route::prefix('admin')->name('admin.')->middleware(['auth'])->group(function () {
    Route::resource('business-participants', BusinessParticipantController::class)->except(['show']);
    Route::post('business-participants/import', [BusinessParticipantController::class, 'import'])->name('business-participants.import');
    Route::get('business-participants/download-template', [BusinessParticipantController::class, 'downloadTemplate'])->name('business-participants.download-template');
});
*/





Route::prefix('admin/business-integrities')->name('admin.business-integrities.')->group(function () {
    Route::get('/', [BusinessIntegrityController::class, 'index'])->name('index');
    Route::get('/create', [BusinessIntegrityController::class, 'create'])->name('create');
    Route::post('/', [BusinessIntegrityController::class, 'store'])->name('store');
    Route::get('/{businessIntegrity}/edit', [BusinessIntegrityController::class, 'edit'])->name('edit');
    Route::put('/{businessIntegrity}', [BusinessIntegrityController::class, 'update'])->name('update');
    Route::delete('/{businessIntegrity}', [BusinessIntegrityController::class, 'destroy'])->name('destroy');

    // Participants Submodule
    Route::get('/{businessIntegrity}/participants', [BusinessParticipantController::class, 'index'])->name('participants.index');
    Route::delete('/{businessIntegrity}/participants/{id}', [App\Http\Controllers\Admin\BusinessParticipantController::class, 'destroy'])->name('participants.destroy');

    //  Add these routes 👇
    Route::get('/{businessIntegrity}/participants/export', [BusinessParticipantController::class, 'export'])->name('participants.export');
    Route::post('/{businessIntegrity}/participants/import', [BusinessParticipantController::class, 'import'])->name('participants.import');
});


/*
Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {
    Route::resource('training-of-trainers', TrainingOfTrainerController::class)->except(['show']);
    Route::post('training-of-trainers/import', [TrainingOfTrainerController::class, 'import'])->name('training-of-trainers.import');
    Route::get('training-of-trainers/download-template', [TrainingOfTrainerController::class, 'downloadTemplate'])->name('training-of-trainers.download-template');

    Route::get('participants-export', [ElearningParticipantController::class, 'export'])->name('participants.export');
Route::post('courses/{course}/participants-import', [ElearningParticipantController::class, 'import'])->name('participants.import');

});

*/


Route::prefix('admin')->middleware(['auth'])->group(function () {
    Route::get('training/{training}/participants', [TrainingParticipantController::class, 'index'])->name('training-participants.index');


    Route::post('training/{training}/participants/import', [TrainingParticipantController::class, 'import'])->name('training-participants.import');
    Route::get('training/participants/export', [TrainingParticipantController::class, 'export'])->name('training-participants.export');
    Route::delete('training/participants/{participant}', [TrainingParticipantController::class, 'destroy'])->name('training-participants.destroy');
});




Route::prefix('admin')->middleware(['auth'])->group(function () {
    Route::get('courses/{course}/participants', [ElearningParticipantController::class, 'index'])->name('participants.index');
    Route::post('courses/{course}/participants', [ElearningParticipantController::class, 'store'])->name('participants.store');
    Route::delete('participants/{participant}', [ElearningParticipantController::class, 'destroy'])->name('participants.destroy');
    Route::get('participants-export', [ElearningParticipantController::class, 'export'])->name('participants.export');
    Route::post('courses/{course}/participants-import', [ElearningParticipantController::class, 'import'])->name('participants.import');


});


Route::prefix('admin')->name('admin.')->middleware(['auth'])->group(function () {
    Route::resource('club-members-participants', ClubMembersParticipantController::class)->except(['show']);
    Route::post('club-members-participants/import', [ClubMembersParticipantController::class, 'import'])->name('club-members-participants.import');

});




Route::get('admin/club-members-participants/download-template', [ClubMembersParticipantController::class, 'downloadTemplate'])->name('admin.club-members-participants.download-template');

Route::resource('elearning-participants', ELearningParticipantController::class)
    ->names('admin.elearning-participants')
    ->only(['index', 'create', 'store', 'edit', 'update', 'destroy']);

Route::post('elearning-participants/import', [ELearningParticipantController::class, 'import'])->name('admin.elearning-participants.import');
Route::get('elearning-participants/download-template', [ELearningParticipantController::class, 'downloadTemplate'])->name('admin.elearning-participants.download-template');

Route::prefix('admin')->name('admin.')->middleware(['auth'])->group(function () {
    Route::resource('recommendations', RecommendationController::class)->except(['show']);
});


Route::get('admin/recommendations/{recommendation}/complaince', [RecommendationController::class, 'complainceForm'])->name('admin.recommendations.complaince.form');

// Update complaince
Route::put('admin/recommendations/{recommendation}/complaince', [RecommendationController::class, 'updateComplaince'])->name('admin.recommendations.complaince.update');

Route::get('admin/recommendations/{recommendation}/changes', [RecommendationController::class, 'changesForm'])->name('admin.recommendations.changes.form');
Route::put('admin/recommendations/{recommendation}/changes', [RecommendationController::class, 'updateChanges'])->name('admin.recommendations.changes.update');




Route::get('training/participants/export-new', [TrainingParticipantController::class, 'exportNew'])->name('training-participants.export.new.updated');


Route::prefix('admin')->middleware(['auth'])->group(function () {
    Route::get('integrity-programs/{program}/participants', [\App\Http\Controllers\Admin\IntegrityProgramParticipantController::class, 'index'])->name('integrity-program-participants.index');

    Route::get('admin/integrity-programs/{program}/participants/export', [IntegrityProgramParticipantController::class, 'export'])->name('integrity-program-participants.export');
    Route::post('admin/integrity-programs/{program}/participants/import', [IntegrityProgramParticipantController::class, 'import'])->name('integrity-program-participants.import');
    Route::delete('/integrity-program-participants/{id}', [IntegrityProgramParticipantController::class, 'destroy'])
        ->name('integrity-program-participants.destroy');




});
        Route::resource('agencies', AgencyController::class);
        Route::resource('research-reports', ResearchReportController::class);
        Route::resource('system-study-reports', App\Http\Controllers\Admin\SystemStudyReportController::class);
        Route::resource('scoping-study-reports', App\Http\Controllers\Admin\ScopingStudyReportController::class);
        Route::resource('asset-declaration-reports', App\Http\Controllers\Admin\AssetDeclarationReportController::class);
        Route::resource('complaints-reports', App\Http\Controllers\Admin\ComplaintsReportController::class);
        Route::resource('integrity-vetting-reports', App\Http\Controllers\Admin\IntegrityVettingReportController::class);
        Route::resource('case-investigation-reports', App\Http\Controllers\Admin\CaseInvestigationReportController::class);




