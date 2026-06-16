<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\FiveYearPlan;
use App\Models\MstDepartment;
use App\Models\MstDivision;
use App\Models\MstFinancialYear;
use App\Models\PerformanceKeyresult;
use App\Models\PerformanceKpi;
use App\Models\PerformanceReview;
use App\Models\PerformanceReviewDetail;
use Inertia\Inertia;
use DB;
use App\Models\PerformanceObjective;

class PerformanceReviewApprovalController extends Controller
{
    

    public function index(Request $request)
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
                ->whereHas('performanceObjective', function ($q) use ($fiveYearPlans, $isPPD, $user) {
                    $q->where('five_year_plan_id', $fiveYearPlans[0]->five_year_plan_id);
                    if (!$isPPD) {
                        $q->where(function($sq) use ($user) {
                            $sq->whereJsonContains('responsible_departments', (string) $user->department_id)
                              ->orWhereJsonContains('responsible_departments', (int) $user->department_id)
                              ->orWhere('responsible_departments', 'like', '%"' . $user->department_id . '"%')
                              ->orWhere('department_id', $user->department_id)
                              ->orWhereHas('strategyKeyResult', fn($ssq) => 
                                $ssq->whereJsonContains('responsible_department', (string) $user->department_id)
                                   ->orWhereJsonContains('responsible_department', (int) $user->department_id)
                                   ->orWhere('responsible_department', 'like', '%"' . $user->department_id . '"%')
                              );
                        });
                    }
                })
                ->get()
            : collect();

        // Get initial KPIs with all key results (not just first)
        $initialKPIs = $initialKeyResults->isNotEmpty()
            ? PerformanceKpi::whereIn(
                'performance_key_results_id',
                $initialKeyResults->pluck('performance_key_results_id')
            )->get()
            : collect();

        // Get departments and divisions
        $departmentsQuery = MstDepartment::query();
        if (!$isPPD) {
            $departmentsQuery->where('department_id', $user->department_id);
        }
        $departments = $departmentsQuery->with('divisions')->get();

        $divisions = $departments->isNotEmpty()
            ? MstDivision::with('department')->where('department_id', $departments[0]->department_id)->get()
            : collect();

        return Inertia::render('Admin/PerformanceKpis/PlanReviewApproval', [
            'fiveYearPlans' => $fiveYearPlans,
            'initialFinancialYears' => $initialFinancialYears,
            'initialKeyResults' => $initialKeyResults,
            'initialKPIs' => $initialKPIs,
            'departments' => $departments,
            'divisions' => $divisions,
            'userDepartment' => $user->department ? [
                'department_id' => $user->department->department_id,
                'department_name' => $user->department->department_name
            ] : null,
        ]);
    }









    public function approval($departmentId, $divisionId, Request $request)
    {
        // dd($request->all());
        // Get additional parameters from query string
        $planId = $request->query('plan_id');
        $financialYearId = $request->query('financial_year_id');
        $performanceReviewType = $request->query('performanceReviewType');

        $objectives = PerformanceObjective::with([
            'strategyKeyResult',
            'fiveYearPlan',
            'financialYear',
            'performanceKeyResults' => function ($query) use ($financialYearId, $performanceReviewType) {
                $query->where('fiscal_year_id', $financialYearId)
                      ->with([
                    'performanceKpis' => function ($q) use ($performanceReviewType) {
                        $q->with([
                            'performanceKeyResult.performanceObjective.fiveYearPlan',
                            'performanceKeyResult.performanceObjective.strategyKeyResult',
                            'reviews' => function ($rq) use ($performanceReviewType) {
                                $rq->latest('updated_on');
                                
                                if ($performanceReviewType) {
                                    switch ($performanceReviewType) {
                                        case '1':
                                            $rq->whereIn('review_quarter', [1, 2, 3, 4]);
                                            break;
                                        case '2':
                                            $rq->whereIn('review_half_year', [1, 2]);
                                            break;
                                        case '3':
                                            $rq->whereIn('review_year', [1]);
                                            break;
                                    }
                                }
                            },
                            'updates' => function($uq) {
                                $uq->latest('created_on');
                            }
                        ])->whereHas('reviews', function($rq) {
                            $rq->whereNotNull('performance_review_id'); // Ensure reviews exist
                        });
                    }
                ]);
            }
        ])
        ->where(function ($q) use ($departmentId) {
            $q->whereJsonContains('responsible_departments', (string) $departmentId)
              ->orWhereJsonContains('responsible_departments', (int) $departmentId)
              ->orWhere('responsible_departments', 'like', '%"' . $departmentId . '"%')
              ->orWhere('department_id', $departmentId)
              ->orWhereHas('strategyKeyResult', fn($sq) => 
                $sq->whereJsonContains('responsible_department', (string) $departmentId)
                   ->orWhereJsonContains('responsible_department', (int) $departmentId)
                   ->orWhere('responsible_department', 'like', '%"' . $departmentId . '"%')
              );
        })
        ->where('five_year_plan_id', $planId)
        ->where(function($q) use ($financialYearId) {
            $q->where('financial_year_id', $financialYearId)
              ->orWhere('financial_year_id', 0);
        })
        ->whereHas('performanceKeyResults', function ($query) use ($financialYearId) {
            $query->where('fiscal_year_id', $financialYearId)
                  ->whereHas('performanceKpis', function($q) {
                      $q->whereHas('reviews', function($rq) {
                          $rq->whereNotNull('performance_review_id');
                      });
                  });
        })
        ->get();

        // dd($objectives);
    
        return inertia('Admin/PerformanceKpis/PerformanceReviewKPIsApproval', [
            'department_id' => $departmentId,
            'division_id' => $divisionId,
            'plan_id' => $planId,
            'financial_year_id' => $financialYearId,
            'objectives' => $objectives,
            'department_name' => $request->department_name,
            'division_name' => $request->division_name,
            'plan_name' => $request->plan_name,
            'financial_year' => $request->financial_year,
            'performanceReviewType' => $performanceReviewType,
        ]);
    }









    public function reviewSubmitted($performanceKpi, $department_id, $division_id, $plan_id, $financial_year_id,$performanceReviewType)
    {
        // dd($performanceKpi, $department_id, $division_id, $plan_id, $financial_year_id);
        $performanceKpi = PerformanceKpi::with([
            'performanceKeyResult.performanceObjective.fiveYearPlan',
            'performanceKeyResult.performanceObjective.strategyKeyResult',
            'performanceKeyResult.financialYear',
            'creator',
            'reviewer',
            'reviews' => function ($q) {
                            $q->latest('updated_on')->first();
                        },
            'updates' => function($query) {
                $query->latest('created_on')->first(); // Change to use created_on
            }
        ])->findOrFail($performanceKpi);

        // dd($performanceKpi);

        return Inertia::render('Admin/PerformanceKpis/ReviewApprovalSubmittedForm', [
            'kpi' => $performanceKpi,
            'department_id' => $department_id,
            'division_id' => $division_id,
            'plan_id' => $plan_id,
            'financial_year_id' => $financial_year_id,
            'performanceReviewType' => $performanceReviewType,
        ]);
    }







   public function reviewSubmittedWithStatus(Request $request)
{
    // dd($request->all());
    $validated = $request->validate([
        'performance_kpis_id' => 'required',
        'review_status' => 'required',
        'reason' => 'nullable|string|max:1000',
        'approval_remarks' => 'nullable|string|max:1000',
        // Add other fields you might need
        'achieved_value' => 'nullable|numeric',
        'achievement_status' => 'nullable|in:1,2,3',
        'capital_budget_utilized' => 'nullable|numeric',
        'current_budget_utilized' => 'nullable|numeric',
        'calibrated_value' => 'nullable|numeric',
        'justification' => 'nullable|string|max:1000',
        'approval_decision' => 'nullable|in:1,2',
    ]);

    // Fixed variable references (removed double $$)
    $approvalRemarks = $request->approval_remarks ?? null;
    $calibratedValue = $request->calibrated_value ?? null;
    $justification = $request->justification ?? null;

    // Check if record already exists
    $performanceKpi = PerformanceReviewDetail::where('performance_kpi_id', $validated['performance_kpis_id'])->first();

    if ($performanceKpi) {
        // Update existing record
        $performanceKpi->update([
            'review_approval_status' => $request->approval_decision,
            'review_approval_remarks' => $approvalRemarks,
            'caliberation' => $calibratedValue,
            'justification' => $justification,
            'approval_review_by' => auth()->id(),
            'approval_review_on' => now(),
            // Add other fields you want to update
            'review_status' => $request->review_status,
            'reason' => $request->reason,
            'achievement_value' => $request->achieved_value,
            'achievement_status' => $request->achievement_status,
            'capital_budget_utilized' => $request->capital_budget_utilized,
            'current_budget_utilized' => $request->current_budget_utilized,
            'remarks' => $request->remarks,
        ]);
    } else {
        // Create new record
        $performanceKpi = PerformanceReviewDetail::create([
            'performance_kpi_id' => $validated['performance_kpis_id'],
            'review_approval_status' => $request->approval_decision,
            'review_approval_remarks' => $approvalRemarks,
            'caliberation' => $calibratedValue,
            'justification' => $justification,
            'approval_review_by' => auth()->id(),
            'approval_review_on' => now(),
            // Add other required fields
            'review_status' => $request->review_status,
            'reason' => $request->reason,
            'achievement_value' => $request->achieved_value,
            'achievement_status' => $request->achievement_status,
            'capital_budget_utilized' => $request->capital_budget_utilized,
            'current_budget_utilized' => $request->current_budget_utilized,
            'remarks' => $request->remarks,
            'updated_by' => auth()->id(),
            'updated_on' => now(),
        ]);
    }

    return redirect()->route('performance-review.approval.index')
        ->with('success', 'KPI review submitted successfully!');
}



}