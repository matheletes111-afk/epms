<?php

namespace App\Http\Controllers;

use App\Models\FiveYearPlan;
use App\Models\MstDepartment;
use App\Models\MstDivision;
use App\Models\MstFinancialYear;
use App\Models\PerformanceKeyresult;
use App\Models\PerformanceKpi;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Barryvdh\DomPDF\Facade\Pdf;
use App\Exports\StrategyPlanExport;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\StrategyPlanPieExport;
use App\Exports\PerformancePlanExport;
use App\Models\PerformanceObjective;

class GenerateReportController extends Controller
{
    public function index(Request $request)
    {
        $fiveYearPlanId = $request->input('fiveyearplan');
        $departmentId = $request->input('department_id');
        $divisionId = $request->input('division_id');
        
        $query = FiveYearPlan::with([
            'objectives.keyResults.kpis.strategyUpdate',
            'objectives' => function ($query) use ($departmentId, $divisionId) {
                if ($departmentId) {
                    $query->whereHas('keyResults', function ($q) use ($departmentId) {
                        $q->where('responsible_department', $departmentId);
                    });
                }
            }
        ]);
    
        if ($fiveYearPlanId) {
            $query->where('five_year_plan_id', $fiveYearPlanId);
        }
    
        $fiveYearPlans = $query->get();
        $departments = MstDepartment::with('divisions')->get();
    
        return inertia('Admin/Reports/StrategyPlan', [
            'fiveYearPlans' => $fiveYearPlans,
            'departments' => $departments,
        ]);
    }
    public function StreategyPlanReportDetailsWithPie(Request $request)
    {
        $fiveYearPlanId = $request->input('fiveyearplan');
        $departmentId = $request->input('department_id');
        $divisionId = $request->input('division_id');
        
        $query = FiveYearPlan::with([
            'objectives.keyResults.kpis.strategyUpdate',
            'objectives' => function ($query) use ($departmentId, $divisionId) {
                if ($departmentId) {
                    $query->whereHas('keyResults', function ($q) use ($departmentId) {
                        $q->where('responsible_department', $departmentId);
                    });
                }
            }
        ]);
    
        if ($fiveYearPlanId) {
            $query->where('five_year_plan_id', $fiveYearPlanId);
        }
    
        $fiveYearPlans = $query->get();
        $departments = MstDepartment::with('divisions')->get();
    
        return inertia('Admin/Reports/StrategyPlanDetails', [
            'fiveYearPlans' => $fiveYearPlans,
            'departments' => $departments,
        ]);
    }

    public function PerformanceReportIndex(Request $request)
    {
        // Get all five year plans
        $fiveYearPlans = FiveYearPlan::all();

        // Get initial financial years for the first plan (if available)
        $initialFinancialYears = $fiveYearPlans->isNotEmpty()
            ? MstFinancialYear::where('five_year_plan_id', $fiveYearPlans[0]->five_year_plan_id)->get()
            : collect();

        // Get initial key results with all necessary relationships
        $initialKeyResults = $fiveYearPlans->isNotEmpty()
            ? PerformanceKeyresult::with([
                'performanceObjective.fiveYearPlan',
                'performanceObjective.strategyKeyResult',
                'performanceObjective.financialYear',
                'financialYear'
            ])
                ->whereHas('performanceObjective', function ($q) use ($fiveYearPlans) {
                    $q->where('five_year_plan_id', $fiveYearPlans[0]->five_year_plan_id);
                })
                ->get()
            : collect();

        // Get initial KPIs with all key results (not just first)
        $initialKPIs = $initialKeyResults->isNotEmpty()
            ? PerformanceKpi::with('updates')->whereIn(
                'performance_key_results_id',
                $initialKeyResults->pluck('performance_key_results_id')
            )->get()
            : collect();

        // Get departments and divisions
        $departments = MstDepartment::all();
        $divisions = $departments->isNotEmpty()
            ? MstDivision::where('department_id', $departments[0]->department_id)->get()
            : collect();

        return Inertia::render('Admin/Reports/PerformancePlan', [
            'fiveYearPlans' => $fiveYearPlans,
            'initialFinancialYears' => $initialFinancialYears,
            'initialKeyResults' => $initialKeyResults,
            'initialKPIs' => $initialKPIs,
            'departments' => $departments,
            'divisions' => $divisions,
        ]);
    }
    public function PerformanceReportDetailsWithPIe(Request $request)
    {
        $user = auth()->user();
        $isPPD = $user->department_id == 1;

        // Get all five year plans
        $fiveYearPlans = FiveYearPlan::all();

        // Get initial financial years for the first plan (if available)
        $initialFinancialYears = $fiveYearPlans->isNotEmpty()
            ? MstFinancialYear::where('five_year_plan_id', $fiveYearPlans[0]->five_year_plan_id)->get()
            : collect();

        // Get initial key results with all necessary relationships
        $initialKeyResults = $fiveYearPlans->isNotEmpty()
            ? PerformanceKeyresult::with([
                'performanceObjective.fiveYearPlan',
                'performanceObjective.strategyKeyResult',
                'performanceObjective.financialYear',
                'financialYear'
            ])
                ->whereHas('performanceObjective', function ($q) use ($fiveYearPlans) {
                    $q->where('five_year_plan_id', $fiveYearPlans[0]->five_year_plan_id);
                })
                ->get()
            : collect();

        // Get initial KPIs with all key results (not just first)
        $initialKPIs = $initialKeyResults->isNotEmpty()
            ? PerformanceKpi::with('updates')->whereIn(
                'performance_key_results_id',
                $initialKeyResults->pluck('performance_key_results_id')
            )->get()
            : collect();

        // Get departments based on user role
        $departmentsQuery = MstDepartment::query();
        if (!$isPPD) {
            $departmentsQuery->where('department_id', $user->department_id);
        }
        $departments = $departmentsQuery->get();

        $selectedDepartment = null;
        if (!$isPPD) {
            $selectedDepartment = $user->department_id;
        }

        $divisions = $departments->isNotEmpty()
            ? MstDivision::where('department_id', $departments[0]->department_id)->get()
            : collect();

        return Inertia::render('Admin/Reports/PerformancePlanDetailsPie', [
            'fiveYearPlans' => $fiveYearPlans,
            'initialFinancialYears' => $initialFinancialYears,
            'initialKeyResults' => $initialKeyResults,
            'initialKPIs' => $initialKPIs,
            'departments' => $departments,
            'divisions' => $divisions,
            'selectedDepartment' => $selectedDepartment,
        ]);
    }




public function exportExcel(Request $request)
{
    $fiveYearPlanId = $request->input('fiveyearplan');
    $departmentId = $request->input('department_id');

    $query = FiveYearPlan::with(['objectives.keyResults.kpis.strategyUpdate']);
    if ($fiveYearPlanId) $query->where('five_year_plan_id', $fiveYearPlanId);
    $plans = $query->get();

    $data = [];

    foreach ($plans as $plan) {
        foreach ($plan->objectives as $objective) {
            foreach ($objective->keyResults as $kr) {
                $deptIds = json_decode($kr->responsible_department, true) ?? [];
                if ($departmentId && !in_array($departmentId, $deptIds)) continue;

                foreach ($kr->kpis as $kpi) {
                    $data[] = [
                        $objective->objective,
                        $kr->key_result,
                        $kpi->kpi,
                        implode(', ', MstDepartment::whereIn('department_id', $deptIds)->pluck('department_name')->toArray()),
                        $kpi->baseline ?? 'N/A',
                        $kpi->target ?? 'N/A'
                    ];
                }
            }
        }
    }

    return Excel::download(new StrategyPlanExport($data), 'strategy-plan.xlsx');
}




public function exportPDF(Request $request)
{
    $fiveYearPlanId = $request->input('fiveyearplan');
    $departmentId = $request->input('department_id');

    $query = FiveYearPlan::with(['objectives.keyResults.kpis.strategyUpdate']);
    if ($fiveYearPlanId) $query->where('five_year_plan_id', $fiveYearPlanId);
    $plans = $query->get();

    $departments = MstDepartment::get()->keyBy('department_id');

    return Pdf::loadView('pdf.strategy-plan', [
        'plans' => $plans,
        'departments' => $departments,
        'selectedDepartmentId' => $departmentId
    ])->download('strategy-plan.pdf');
}



public function exportStrategyPlanWithPieExcel(Request $request)
{
    $fiveYearPlanId = $request->input('fiveyearplan');
    $departmentId = $request->input('department_id');
    $divisionId = $request->input('division_id');

    $query = FiveYearPlan::with(['objectives.keyResults.kpis.strategyUpdate']);

    if ($fiveYearPlanId) {
        $query->where('five_year_plan_id', $fiveYearPlanId);
    }

    $fiveYearPlans = $query->get();
    $data = [];

    foreach ($fiveYearPlans as $plan) {
        foreach ($plan->objectives as $objective) {
            foreach ($objective->keyResults as $kr) {
                $deptIds = json_decode($kr->responsible_department ?? '[]', true);

                if ($departmentId && !in_array($departmentId, $deptIds)) {
                    continue;
                }

                foreach ($kr->kpis as $kpi) {
                    // dd($kpi);
                    $data[] = [
                        $objective->objective,
                        $kr->key_result,
                        $kpi->kpi,
                        implode(', ', MstDepartment::whereIn('department_id', $deptIds)->pluck('department_name')->toArray()),
                        $kpi->baseline,
                        $kpi->target,
                        $kpi->strategyUpdate[0]->achieved_value ?? '',
                        $kpi->strategyUpdate[0]->update_remarks ?? '',
                    ];
                }
            }
        }
    }

    return Excel::download(new StrategyPlanPieExport($data), 'strategy_plan_with_pie.xlsx');
}




public function exportStrategyPlanWithPiePdf(Request $request)
{
    $fiveYearPlanId = $request->input('fiveyearplan');
    $departmentId = $request->input('department_id');
    $divisionId = $request->input('division_id');

    $query = FiveYearPlan::with(['objectives.keyResults.kpis.strategyUpdate']);

    if ($fiveYearPlanId) {
        $query->where('five_year_plan_id', $fiveYearPlanId);
    }

    $fiveYearPlans = $query->get();
    $departments = MstDepartment::all();

    $data = [
        'fiveYearPlans' => $fiveYearPlans,
        'departments' => $departments,
        'selectedPlanId' => $fiveYearPlanId,
        'selectedDepartmentId' => $departmentId,
        'selectedDivisionId' => $divisionId,
    ];

    $pdf = Pdf::loadView('pdf.strategy-plan-pie', $data);
    return $pdf->download('strategy_plan_with_pie.pdf');
}






public function exportPerformancePlanExcel(Request $request)
{
    $reportData = $this->buildPerformancePlanReportData($request);
    return Excel::download(new PerformancePlanExport($reportData), 'performance-plan.xlsx');
}

public function downloadPerformancePlanPdf(Request $request)
{
    $reportData = $this->buildPerformancePlanReportData($request);
    $pdf = Pdf::loadView('pdf.performance_plan', compact('reportData'));
    return $pdf->download('performance-plan.pdf');
}

protected function buildPerformancePlanReportData(Request $request)
{
    // dd($request->all());
    $planId = $request->fiveyearplan;
    $financialYear = $request->fiscal_year;
    $performanceReviewType = $request->input('review_type');

    $query = PerformanceObjective::with([
        'strategyKeyResult',
        'fiveYearPlan',
        'financialYear',
    ]);

    // Add KPI and review-related filters only if review_type is passed
    if ($performanceReviewType) {
        $query->with([
            'performanceKeyResults' => function ($krQuery) use ($financialYear, $performanceReviewType) {
                $krQuery->where('fiscal_year_id', $financialYear)
                        ->with(['performanceKpis' => function ($kpiQuery) use ($performanceReviewType) {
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

    // Required filters
    if ($planId) {
        $query->where('five_year_plan_id', $planId);
    }

    if ($financialYear) {
        $query->where(function($q) use ($financialYear) {
            $q->where('financial_year_id', $financialYear)
              ->orWhere('financial_year_id', 0);
        });

        // Ensure objective has at least one key result for this financial year
        // and that key result has at least one KPI
        $query->whereHas('performanceKeyResults', function($q) use ($financialYear) {
            $q->where('fiscal_year_id', $financialYear)
              ->whereHas('performanceKpis');
        });
    }

    // Optional filters
    if ($request->filled('department_id')) {
        $query->where('department_id', $request->department_id);
    }

    if ($request->filled('division_id')) {
        $query->where('division_id', $request->division_id);
    }

    // If review type is set, ensure only objectives with valid reviews are returned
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
    $data = [];

    foreach ($objectives as $objective) {
        foreach ($objective->performanceKeyResults as $kr) {
            foreach ($kr->performanceKpis as $kpi) {
                // dd($kpi);
                $data[] = [
                    'objective' => optional($objective->strategyKeyResult)->key_result ?? '-',
                    'key_result' => $kr->key_result,
                    'kpi' => $kpi->key_performance_indicator,
                    'baseline' => $kpi->base_line_value,
                    'target' => $kpi->target_value,
                    'outstanding' => $kpi->trend_value_outstanding,
                    'very_good' => $kpi->trend_value_very_good,
                    'good' => $kpi->trend_value_good,
                    'fair' => $kpi->trend_value_fair,
                    'current_budget' => $kpi->current_budget,
                    'capital_budget' => $kpi->capital_budget,
                    'status' => $kpi->review_status ?? 'Not Reviewed'
                ];
            }
        }
    }
    return $data;
}





}
