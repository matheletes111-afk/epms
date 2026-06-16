<?php

namespace App\Http\Controllers;

use App\Models\FiveYearPlan;
use App\Models\MstDepartment;
use App\Models\MstDivision;
use App\Models\MstFinancialYear;
use App\Models\PerformanceKeyresult;
use App\Models\PerformanceKpi;
use App\Models\PerformanceObjective;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Illuminate\Support\Str;

class PerformanceDashboardController extends Controller
{
    // PerformanceDashboardController.php

    public function index(Request $request)
    {
        $user = auth()->user();
        $isPPD = $user->department_id == 1;

        // Determine initial filters if none are provided in the request
        if (!$request->anyFilled(['planId', 'fiscalYearId', 'departmentId', 'divisionId'])) {
            $latestPlan = FiveYearPlan::latest('start_date')->first();
            if ($latestPlan) {
                $request->merge(['planId' => $latestPlan->five_year_plan_id]);

                $latestFiscalYear = MstFinancialYear::where('five_year_plan_id', $latestPlan->five_year_plan_id)
                                                      ->latest('start_date')
                                                      ->first();
                if ($latestFiscalYear) {
                    $request->merge(['fiscalYearId' => $latestFiscalYear->fiscal_year_id]);
                }
            }

            if (!$isPPD) {
                $request->merge(['departmentId' => $user->department_id]);
            }
        }

        $tab = $request->input('tab', 'objectives');
        $filterOptions = $this->getFilterOptions($request);
        $data = [];
        // After merging defaults, we should always have filters on initial load.
        if ($request->anyFilled(['planId', 'fiscalYearId', 'departmentId', 'divisionId'])) {
            $data = $this->getTabData($tab, $request);
        }

        return Inertia::render('Admin/PerformanceKpis/PlanDashboard', array_merge($filterOptions, [
            'tab' => $tab,
            Str::plural($tab) => $data,
            'filters' => $request->only(['planId', 'fiscalYearId', 'departmentId', 'divisionId']),
            'hasFilters' => $request->anyFilled(['planId', 'fiscalYearId', 'departmentId', 'divisionId'])
        ]));
    }

    protected function getFilterOptions(Request $request)
    {
        $user = auth()->user();
        $isPPD = $user->department_id == 1; // Policy and Planning Division

        $fiveYearPlans = FiveYearPlan::select('five_year_plan_id as id', 'five_year_plan_name as name')
            ->orderBy('start_date', 'desc')
            ->get();

        $departmentsQuery = MstDepartment::select('department_id as id', 'department_name as name')
            ->orderBy('department_name');

        if (!$isPPD) {
            $departmentsQuery->where('department_id', $user->department_id);
        }

        $departments = $departmentsQuery->get();

        $selectedPlanId = $request->input('planId');
        $selectedDepartmentId = $request->input('departmentId');

        // Force departmentId if not PPD
        if (!$isPPD) {
            $selectedDepartmentId = $user->department_id;
        }

        return [
            'fiveYearPlans' => $fiveYearPlans,
            'financialYears' => $selectedPlanId
                ? DB::table('mst_fiscal_year') // Correct table name
                    ->where('five_year_plan_id', $selectedPlanId) // Correct column name
                    ->select('fiscal_year_id as id', 'fiscal_year as name') // Correct columns
                    ->get()
                : collect(),
            'departments' => $departments,
            'divisions' => $selectedDepartmentId
                ? MstDivision::where('department_id', $selectedDepartmentId)
                    ->select('division_id as id', 'division_name as name')
                    ->get()
                : collect(),
        ];
    }

    // Tab views (Inertia)
    public function objectivesIndex(Request $request)
    {
        return $this->renderTabView('objectives', $request);
    }

    public function keyResultsIndex(Request $request)
    {
        return $this->renderTabView('keyresults', $request);
    }

    public function kpisIndex(Request $request)
    {
        return $this->renderTabView('kpis', $request);
    }

    // Shared methods
    protected function renderTabView(string $tab, Request $request)
    {
        $filterOptions = $this->getFilterOptions($request);
        $data = $this->getTabData($tab, $request);

        return Inertia::render('Admin/PerformanceKpis/PlanDashboard', array_merge($filterOptions, [
            'tab' => $tab,
            Str::plural($tab) => $data,
            'filters' => $request->only(['planId', 'fiscalYearId', 'departmentId', 'divisionId'])
        ]));
    }

    protected function getTabData(string $tab, Request $request)
    {
        $filterOptions = $this->getFilterOptions($request);

        switch ($tab) {
            case 'objectives':
                $query = PerformanceObjective::with(['department', 'division', 'financialYear','strategyKeyResult']);
                $this->applyCommonFilters($query, $request, 'objective');
                return $query->get();

            case 'keyresults':
                $query = PerformanceKeyresult::with(['PerformanceObjective', 'financialYear']);
                $this->applyCommonFilters($query, $request, 'keyresult');
                return $query->get();

            case 'kpis':
                $query = PerformanceKpi::with(['performanceKeyResult']);
                $this->applyCommonFilters($query, $request, 'kpi');
                return $query->get();

            default:
                return collect();
        }
    }


    protected function applyCommonFilters($query, Request $request, string $type)
    {
        $user = auth()->user();
        $isPPD = $user->department_id == 1;
        $departmentId = $isPPD ? $request->departmentId : $user->department_id;

        if ($request->planId) {
            switch ($type) {
                case 'objective':
                    $query->where('five_year_plan_id', $request->planId);
                    break;

                case 'keyresult':
                    $query->whereHas('performanceObjective', function ($q) use ($request) {
                        $q->where('five_year_plan_id', $request->planId);

                        if ($request->objectiveId) {
                            $q->where('performance_objective_id', $request->objectiveId);
                        }
                    });
                    break;

                case 'kpi':
                    $query->whereHas('performanceKeyResult.performanceObjective', function ($q) use ($request) {
                        $q->where('five_year_plan_id', $request->planId);

                         if ($request->keyResultId) {
                            $q->where('performance_key_results_id', $request->keyResultId);
                        }

                    });
                    break;
            }
        }

        if ($request->fiscalYearId) {
            match ($type) {
                'objective' => $query->where(function($q) use ($request) {
                    $q->where('financial_year_id', $request->fiscalYearId)
                      ->orWhere('financial_year_id', 0);
                }),
                'keyresult' => $query->where('fiscal_year_id', $request->fiscalYearId),
                'kpi' => $query->whereHas('performanceKeyResult', fn($q) =>
                    $q->where('fiscal_year_id', $request->fiscalYearId)),
            };
        }

        if ($departmentId) {
            match ($type) {
                'objective' => $query->where(fn($q) => 
                    $q->whereJsonContains('responsible_departments', (string) $departmentId)
                      ->orWhereJsonContains('responsible_departments', (int) $departmentId)
                      ->orWhere('responsible_departments', 'like', '%"' . $departmentId . '"%')
                      ->orWhere('department_id', $departmentId)
                      ->orWhereHas('strategyKeyResult', fn($sq) => 
                        $sq->whereJsonContains('responsible_department', (string) $departmentId)
                           ->orWhereJsonContains('responsible_department', (int) $departmentId)
                           ->orWhere('responsible_department', 'like', '%"' . $departmentId . '"%')
                      )
                ),
                'keyresult' => $query->whereHas('performanceObjective', fn($q) =>
                    $q->where(fn($sq) => 
                        $sq->whereJsonContains('responsible_departments', (string) $departmentId)
                           ->orWhereJsonContains('responsible_departments', (int) $departmentId)
                           ->orWhere('responsible_departments', 'like', '%"' . $departmentId . '"%')
                           ->orWhere('department_id', $departmentId)
                           ->orWhereHas('strategyKeyResult', fn($ssq) => 
                                $ssq->whereJsonContains('responsible_department', (string) $departmentId)
                                   ->orWhereJsonContains('responsible_department', (int) $departmentId)
                                   ->orWhere('responsible_department', 'like', '%"' . $departmentId . '"%')
                           )
                    )
                ),
                'kpi' => $query->whereHas('performanceKeyResult.performanceObjective', fn($q) =>
                    $q->where(fn($sq) => 
                        $sq->whereJsonContains('responsible_departments', (string) $departmentId)
                           ->orWhereJsonContains('responsible_departments', (int) $departmentId)
                           ->orWhere('responsible_departments', 'like', '%"' . $departmentId . '"%')
                           ->orWhere('department_id', $departmentId)
                           ->orWhereHas('strategyKeyResult', fn($ssq) => 
                                $ssq->whereJsonContains('responsible_department', (string) $departmentId)
                                   ->orWhereJsonContains('responsible_department', (int) $departmentId)
                                   ->orWhere('responsible_department', 'like', '%"' . $departmentId . '"%')
                           )
                    )
                ),
            };
        }

        if ($request->divisionId) {
            match ($type) {
                'objective' => $query->where('division_id', $request->divisionId),
                'keyresult' => $query->whereHas('performanceObjective', fn($q) =>
                    $q->where('division_id', $request->divisionId)),
                'kpi' => $query->whereHas('performanceKeyResult.performanceObjective', fn($q) =>
                    $q->where('division_id', $request->divisionId)),
            };
        }

        return $query;
    }
    // public function getPerformanceObjectivesByPlanYear($planId, $yearId)
    // {
    //     $objectives = PerformanceObjective::with([
    //         'strategyKeyResult',
    //         'fiveYearPlan',
    //         'financialYear'
    //     ])
    //         ->where('five_year_plan_id', $planId)
    //         ->where('financial_year_id', $yearId)
    //         ->get();

    //         $objectivewithkeyresultkpi = PerformanceKeyresult::with([
    //             'performanceObjective.strategyKeyResult',
    //             'performanceObjective.fiveYearPlan',
    //             'performanceObjective.financialYear',
    //             'financialYear'
    //         ])
    //         ->whereHas('performanceObjective', function ($q) use ($planId, $yearId) {
    //             $q->where('five_year_plan_id', $planId)
    //                 ->where('financial_year_id', $yearId);
    //         })
    //         ->get();

    //     return response()->json([
    //         'data' => $objectives,
    //         'status' => 'success'
    //     ]);
    // }
    public function getPerformanceObjectivesByPlanYear($planId, $financialYear, Request $request)
    {
        $performanceReviewType = $request->input('review_type');

        $query = PerformanceObjective::with([
            'strategyKeyResult',
            'fiveYearPlan',
            'financialYear',
        ]);

        // Add filters for plan and year
        $query->where('five_year_plan_id', $planId)
            ->where(function($q) use ($financialYear) {
                $q->where('financial_year_id', $financialYear)
                  ->orWhere('financial_year_id', 0);
            });

        // Ensure objective has at least one key result for this financial year
        // and that key result has at least one KPI
        $query->whereHas('performanceKeyResults', function($q) use ($financialYear) {
            $q->where('fiscal_year_id', $financialYear)
              ->whereHas('performanceKpis');
        });

        // Add KPI and review-related filters only if review_type is passed
        if ($performanceReviewType) {
            $query->with([
                'performanceKeyResults' => function ($krQuery) use ($financialYear, $performanceReviewType) {
                    $krQuery->where('fiscal_year_id', $financialYear)
                            ->with(['performanceKpis' => function ($kpiQuery) use ($performanceReviewType) {
                        // Ensure only KPIs with valid reviews are loaded
                        $kpiQuery->whereHas('reviews', function ($q) use ($performanceReviewType) {
                            switch ($performanceReviewType) {
                                case '1':
                                    $q->whereNotNull('review_quarter')->whereIn('review_quarter', [1, 2, 3, 4]);
                                    break;
                                case '2':
                                    $q->whereNotNull('review_half_year')->whereIn('review_half_year', [1, 2]);
                                    break;
                                case '3':
                                    $q->whereNotNull('review_year')->whereIn('review_year', [1]);
                                    break;
                            }
                        });

                        // Load nested relations with review filters
                        $kpiQuery->with([
                            'creator',
                            'reviewer',
                            'modifier',
                            'updates' => function ($q) {
                            $q->with(['creator', 'modifier']);
                        },
                            'reviews' => function ($q) use ($performanceReviewType) {
                            $q->latest('updated_on');

                            switch ($performanceReviewType) {
                                case '1':
                                    $q->whereNotNull('review_quarter')->whereIn('review_quarter', [1, 2, 3, 4]);
                                    break;
                                case '2':
                                    $q->whereNotNull('review_half_year')->whereIn('review_half_year', [1, 2]);
                                    break;
                                case '3':
                                    $q->whereNotNull('review_year')->whereIn('review_year', [1]);
                                    break;
                            }
                        }
                        ]);
                    }]);
                }
            ]);
        } else {
            // If no review_type is provided, load KPIs normally
            $query->with([
                'performanceKeyResults' => function ($krQuery) use ($financialYear) {
                    $krQuery->where('fiscal_year_id', $financialYear)
                            ->with(['performanceKpis' => function ($kpiQuery) {
                        $kpiQuery->with([
                            'creator',
                            'reviewer',
                            'modifier',
                            'updates' => function ($q) {
                                $q->with(['creator', 'modifier']);
                            },
                            'reviews' => function ($q) {
                                $q->latest('updated_on');
                            }
                        ]);
                    }]);
                }
            ]);
        }

        // Optional filters
        $user = auth()->user();
        $isPPD = $user->department_id == 1;
        $departmentId = $isPPD ? $request->input('department_id') : $user->department_id;

        if ($departmentId) {
            $query->where(function($q) use ($departmentId) {
                $q->whereJsonContains('responsible_departments', (string) $departmentId)
                  ->orWhereJsonContains('responsible_departments', (int) $departmentId)
                  ->orWhere('responsible_departments', 'like', '%"' . $departmentId . '"%')
                  ->orWhere('department_id', $departmentId)
                  ->orWhereHas('strategyKeyResult', fn($sq) => 
                    $sq->whereJsonContains('responsible_department', (string) $departmentId)
                       ->orWhereJsonContains('responsible_department', (int) $departmentId)
                       ->orWhere('responsible_department', 'like', '%"' . $departmentId . '"%')
                  );
            });
        }
        if ($request->has('division_id')) {
            $query->where('division_id', $request->division_id);
        }

        // If performance review type is set and no KPIs match, filter out the entire objective
        if ($performanceReviewType) {
            $query->whereHas('performanceKeyResults.performanceKpis.reviews', function ($q) use ($performanceReviewType) {
                switch ($performanceReviewType) {
                    case '1':
                        $q->whereNotNull('review_quarter')->whereIn('review_quarter', [1, 2, 3, 4]);
                        break;
                    case '2':
                        $q->whereNotNull('review_half_year')->whereIn('review_half_year', [1, 2]);
                        break;
                    case '3':
                        $q->whereNotNull('review_year')->whereIn('review_year', [1]);
                        break;
                }
            });
        }

        $objectives = $query->get();

        return response()->json([
            'data' => $objectives,
            'status' => 'success'
        ]);
    }

    public function getPerformanceKpisByPerformanceKeyresult($performance_keyresult)
    {
        $kpis = PerformanceKpi::with([
            'performanceKeyResult.performanceObjective.strategyKeyResult',
            'performanceKeyResult.performanceObjective.fiveYearPlan',
            'performanceKeyResult.financialYear'
        ])
            ->where('performance_key_results_id', $performance_keyresult)
            ->get();

        return response()->json([
            'data' => $kpis,
            'status' => 'success'
        ]);
    }

    public function submitForApproval(Request $request)
    {
        $validated = $request->validate([
            'kpi_ids' => 'required|array',
            'kpi_ids.*' => 'exists:tbl_performance_kpis,performance_kpis_id'
        ]);

        try {
            PerformanceKpi::whereIn('performance_kpis_id', $validated['kpi_ids'])
                ->update([
                    'review_status' => 'submitted'
                ]);

            return response()->json([
                'message' => 'KPIs submitted for approval successfully',
                'status' => 'success'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to submit KPIs for approval',
                'error' => $e->getMessage(),
                'status' => 'error'
            ], 500);
        }
    }

    // App\Http\Controllers\PerformanceObjectiveController.php
    public function getFilteredObjectives(Request $request)
    {
        try {
            $user = auth()->user();
            $isPPD = $user->department_id == 1;
            $departmentId = $isPPD ? $request->departmentId : $user->department_id;

            $query = PerformanceObjective::query();

            if ($request->has('planId') && $request->planId) {
                $query->where('five_year_plan_id', $request->planId);
            }

            if ($departmentId) {
                $query->where(function($q) use ($departmentId) {
                    $q->whereJsonContains('responsible_departments', (string) $departmentId)
                      ->orWhereJsonContains('responsible_departments', (int) $departmentId)
                      ->orWhere('responsible_departments', 'like', '%"' . $departmentId . '"%')
                      ->orWhere('department_id', $departmentId)
                      ->orWhereHas('strategyKeyResult', fn($sq) => 
                        $sq->whereJsonContains('responsible_department', (string) $departmentId)
                           ->orWhereJsonContains('responsible_department', (int) $departmentId)
                           ->orWhere('responsible_department', 'like', '%"' . $departmentId . '"%')
                      );
                });
            }

            if ($request->has('divisionId') && $request->divisionId) {
                $query->where('division_id', $request->divisionId);
            }

            // Filter out objectives without key results and KPIs
            $query->whereHas('performanceKeyResults.performanceKpis');

            $objectives = $query->get(['performance_objective_id', 'objective_description']);

            return response()->json([
                'success' => true,
                'data' => $objectives
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch objectives: ' . $e->getMessage()
            ], 500);
        }
    }

    // App\Http\Controllers\PerformanceKeyResultController.php
    public function getKeyPerformanceResultsByObjective($objectiveId, Request $request)
    {
        // dd($request->all());
        try {
            $keyResults = PerformanceKeyResult::where('performance_objectives_id', $objectiveId)
                ->get(['performance_key_results_id', 'key_result']);

            return response()->json([
                'success' => true,
                'data' => $keyResults
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch key results: ' . $e->getMessage()
            ], 500);
        }
    }

}
