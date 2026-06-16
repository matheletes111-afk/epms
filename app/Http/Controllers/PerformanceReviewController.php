<?php

namespace App\Http\Controllers;

use App\Models\FiveYearPlan;
use App\Models\MstDepartment;
use App\Models\MstDivision;
use App\Models\MstFinancialYear;
use App\Models\PerformanceKeyresult;
use App\Models\PerformanceKpi;
use App\Models\PerformanceReview;
use App\Models\PerformanceReviewDetail;
use Illuminate\Http\Request;
use Inertia\Inertia;
use DB;

class PerformanceReviewController extends Controller
{


    public function index(Request $request)
    {
        $user = auth()->user();
        $isPPD = $user->department_id == 1;

        // Eager load all relationships with proper nesting
        $fiveYearPlans = FiveYearPlan::all();
        $userDepartment = $user->department;
        // dd($userDepartment->department_id);

        $initialFinancialYears = $fiveYearPlans->isNotEmpty()
            ? MstFinancialYear::where('five_year_plan_id', $fiveYearPlans[0]->five_year_plan_id)->get()
            : collect();

        $initialKeyResults = $fiveYearPlans->isNotEmpty()
            ? PerformanceKeyresult::with([
                'performanceObjective.fiveYearPlan',
                'performanceObjective.strategyKeyResult',
                'performanceObjective.financialYear',
                'financialYear',
                'performanceKpis' => function ($query) {
                    $query->with([
                        'performanceKeyResult.performanceObjective.fiveYearPlan',
                        'performanceKeyResult.performanceObjective.strategyKeyResult',
                        'reviews' => function ($q) {
                            $q->latest('updated_on');
                        },
                        'updates' => function ($query) {
                            $query->latest('created_on')->first(); // Change to use created_on
                        }
                    ]);
                }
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
        // dd($initialKeyResults);

        // Get departments and divisions
        $departmentsQuery = MstDepartment::query();
        if (!$isPPD) {
            $departmentsQuery->where('department_id', $user->department_id);
        }
        $departments = $departmentsQuery->get();

        $divisions = $departments->isNotEmpty()
            ? MstDivision::where('department_id', $departments[0]->department_id)->get()
            : collect();

        return Inertia::render('Admin/PerformanceKpis/PlanReview', [
            'fiveYearPlans' => $fiveYearPlans,
            'initialFinancialYears' => $initialFinancialYears,
            'initialKeyResults' => $initialKeyResults,
            'userDepartment' => $userDepartment ? [
                'department_id' => $userDepartment->department_id,
                'department_name' => $userDepartment->department_name
            ] : null,
            'departments' => $departments,
            'divisions' => $divisions,
        ]);
    }

    public function show($kpiId)
    {
        $kpi = PerformanceKpi::with([
            'performanceKeyResult.performanceObjective.fiveYearPlan',
            'performanceKeyResult.performanceObjective.strategyKeyResult',
            'performanceKeyResult.financialYear',
            'reviews' => function ($query) {
                $query->with('details') // Eager load the details
                    ->orderBy('updated_on', 'desc'); // Order by updated_on descending
            },
            'reviews.details' // Explicitly load details relationship
        ])->findOrFail($kpiId);

        // Get the latest review separately
        $latestReview = $kpi->reviews->sortByDesc('updated_on')->first();

        return Inertia::render('Admin/PerformanceKpis/ReviewForm', [
            'kpi' => $kpi,
            'latestReview' => $latestReview ? $latestReview->load('details') : null,
            'latestUpdate' => $kpi->updates->sortByDesc('created_at')->first() ?? null
        ]);
    }

    // public function review(Request $request, $kpiId)
    // {
    //     $validated = $request->validate([
    //         'performance_review_type' => 'required|string|max:2000',
    //         'mov_file' => 'nullable|file|mimes:pdf,doc,docx,xls,xlsx,jpg,png|max:2048',
    //         'review_quarter' => 'nullable|numeric',//this is updated if the review type is Quarterly Review
    //         'review_half_year' => 'nullable|numeric', //this is updated if the review type is Half Yearly Review
    //         'review_year' => 'nullable|numeric', //this is updated if the review type is Yearly Review
    //         'review_status' => 'nullable|numeric',
    //         'key_performance_indicator' => 'nullable',
    //         'kpi_description' => 'nullable',
    //         'kpi_weightage' => 'nullable',
    //         'base_line_value' => 'nullable',
    //         'target_value' => 'nullable',
    //         'trend_value_outstanding' => 'nullable',
    //         'trend_value_very_good' => 'nullable',
    //         'trend_value_good' => 'nullable',
    //         'trend_value_fair' => 'nullable',
    //         'capital_budget' => 'nullable',
    //         'data_source' => 'nullable',
    //         'reason' => 'nullable',
    //         'remarks' => 'nullable',

    //     ]);

    //     // Handle file upload
    //     $filePath = null;
    //     if ($request->hasFile('mov_file')) {
    //         $filePath = $request->file('mov_file')->store('mov_files');
    //     }

    //     // Check if an update already exists for this KPI
    //     $existingUpdate = PerformanceReview::where('performance_kpi_id', $kpiId)
    //         ->where('updated_by', auth()->id())
    //         ->orderBy('updated_on', 'desc')  // Changed from created_at to updated_on
    //         ->first();

    //     if ($existingUpdate) {
    //         // Update existing record
    //         $existingUpdate->update([
    //             'achieved_value' => $validated['achieved_value'],
    //             'achievement_status' => $validated['achievement_status'],
    //             'mov_file_path' => $filePath ?? $existingUpdate->mov_file_path,
    //             'capital_budget_utilized' => $validated['capital_budget_utilized'],
    //             'current_budget_utilized' => $validated['current_budget_utilized'],
    //             'remarks' => $validated['remarks'],
    //             'modified_by' => auth()->id(),
    //             'modified_on' => now(),
    //         ]);

    //         $message = 'KPI update modified successfully!';
    //     } else {
    //         // Create new update record
    //         PerformanceReview::create([
    //             'performance_kpi_id' => $kpiId,
    //             'achieved_value' => $validated['achieved_value'],
    //             'achievement_status' => $validated['achievement_status'],
    //             'mov_file_path' => $filePath,
    //             'capital_budget_utilized' => $validated['capital_budget_utilized'],
    //             'current_budget_utilized' => $validated['current_budget_utilized'],
    //             'remarks' => $validated['remarks'],
    //             'updated_by' => auth()->id(),
    //             'updated_on' => now(),
    //         ]);

    //         $message = 'KPI update submitted successfully!';
    //     }

    //     return redirect()->back()->with('success', $message);
    // }

    public function review(Request $request, $performance_kpis_id)
    {
        DB::beginTransaction();

        try {
            // Base validation rules
            $validationRules = [
                'performance_review_type' => 'required|in:1,2,3',
                // 'review_strategy_type' => 'required|in:1,2,3',
                'review_quarter' => 'required_if:review_strategy_type,1|nullable|in:1,2,3,4',
                'review_half_year' => 'required_if:review_strategy_type,2|nullable|in:1,2',
            ];

            // Conditionally add rules based on review type
            switch ($request->performance_review_type) {
                case '1': // Remove
                    $validationRules['reason'] = 'required|string|max:5000';
                    break;

                case '2': // Revise
                    $validationRules = array_merge($validationRules, [
                        'achieved_value' => 'required|numeric',
                        'achievement_status' => 'required|in:1,2,3',
                        'current_budget_utilized' => 'nullable|numeric',
                        'capital_budget_utilized' => 'nullable|numeric',
                        'remarks' => 'nullable|string',
                        'mov_file' => 'nullable|file|mimes:pdf,doc,docx,xls,xlsx,jpg,png|max:2048',
                    ]);
                    break;

                case '3': // Update
                    $validationRules = array_merge($validationRules, [
                        'achieved_value' => 'required|numeric',
                        'achievement_status' => 'required|in:1,2,3',
                        'current_budget_utilized' => 'nullable|numeric',
                        'capital_budget_utilized' => 'nullable|numeric',
                        'remarks' => 'nullable|string',
                        'mov_file' => 'nullable|file|mimes:pdf,doc,docx,xls,xlsx,jpg,png|max:2048',
                        'key_performance_indicator' => 'required|string',
                        'base_line_value' => 'required|string',
                        'target_value' => 'required|string',
                        'current_budget' => 'nullable|numeric',
                        'capital_budget' => 'nullable|numeric',
                        'data_source' => 'required|string',
                        'trend_value_outstanding' => 'required|string',
                        'trend_value_very_good' => 'required|string',
                        'trend_value_good' => 'required|string',
                        'trend_value_fair' => 'required|string',
                    ]);
                    break;
            }

            $validated = $request->validate($validationRules);

            // Common review data
            $reviewData = [
                'performance_review_type' => $request->performance_review_type,
                'review_quarter' => $request->review_strategy_type === '1' ? $request->review_quarter : null,
                'review_half_year' => $request->review_strategy_type === '2' ? $request->review_half_year : null,
                'review_year' => $request->review_strategy_type === '3' ? "1" : null,
                'updated_by' => auth()->id(),
                'updated_on' => now(),
                'review_status' => 1, // Pending
            ];

            // Handle file upload
            $movFilePath = null;
            if ($request->hasFile('mov_file')) {
                $movFilePath = $request->file('mov_file')->store('performance/mov', 'public');
            } elseif ($kpi = PerformanceKpi::find($performance_kpis_id)) {
                $movFilePath = $kpi->mov_file_path;
            }

            // Create/update review record
            $review = PerformanceReview::updateOrCreate(
                ['performance_kpi_id' => $performance_kpis_id, 'review_status' => 1],
                $reviewData
            );

            // Create review details based on type
            $reviewDetailData = [
                'performance_review_id' => $review->performance_review_id,
                'performance_kpi_id' => $performance_kpis_id,
                'review_status' => 1,
                'updated_by' => auth()->id(),
                'updated_on' => now(),
                'review_approval_status' => 1,
            ];

            switch ($request->performance_review_type) {
                case '1': // Remove
                    // Get the KPI and Review data before deletion
                    $kpi = PerformanceKpi::findOrFail($performance_kpis_id);
                    $review = PerformanceReview::where('performance_kpi_id', $performance_kpis_id)
                        ->where('review_status', 1)
                        ->first();

                    // Create review details with all KPI data and reason
                    $reviewDetailData = array_merge($reviewDetailData, [
                        'reason' => $request->reason,
                        // Store all relevant KPI data for historical record
                        'key_performance_indicator' => $kpi->key_performance_indicator,
                        'base_line_value' => $kpi->base_line_value,
                        'target_value' => $kpi->target_value,
                        'current_budget' => $kpi->current_budget,
                        'capital_budget' => $kpi->capital_budget,
                        'data_source' => $kpi->data_source,
                        'trend_value_outstanding' => $kpi->trend_value_outstanding,
                        'trend_value_very_good' => $kpi->trend_value_very_good,
                        'trend_value_good' => $kpi->trend_value_good,
                        'trend_value_fair' => $kpi->trend_value_fair,
                        'mov_file_path' => $kpi->mov_file_path,
                    ]);

                    // Create the review detail record first
                    PerformanceReviewDetail::create($reviewDetailData);

                    // Then delete both PerformanceReview and PerformanceKpi records
                    if ($review) {
                        $review->delete(); // or $review->forceDelete() if soft delete is enabled
                    }
                    $kpi->delete(); // or $kpi->forceDelete() if soft delete is enabled

                    break;

                case '2': // Revise
                    $reviewDetailData = array_merge($reviewDetailData, [
                        'achievement_value' => $request->achieved_value,
                        'achievement_status' => $request->achievement_status,
                        'current_budget_utilized' => $request->current_budget_utilized,
                        'capital_budget_utilized' => $request->capital_budget_utilized,
                        'remarks' => $request->remarks,
                        'mov_file_path' => $movFilePath,
                    ]);
                    break;

                case '3': // Update
                    $reviewDetailData = array_merge($reviewDetailData, [
                        'achievement_value' => $request->achieved_value,
                        'achievement_status' => $request->achievement_status,
                        'current_budget_utilized' => $request->current_budget_utilized,
                        'capital_budget_utilized' => $request->capital_budget_utilized,
                        'remarks' => $request->remarks,
                        'mov_file_path' => $movFilePath,
                        // 'performance_kpi_history_id' => $this->createKpiHistory($performance_kpis_id),
                    ]);

                    // Update main KPI record
                    $kpiData = [
                        'key_performance_indicator' => $request->key_performance_indicator,
                        'base_line_value' => $request->base_line_value,
                        'target_value' => $request->target_value,
                        'current_budget' => $request->current_budget,
                        'capital_budget' => $request->capital_budget,
                        'data_source' => $request->data_source,
                        'trend_value_outstanding' => $request->trend_value_outstanding,
                        'trend_value_very_good' => $request->trend_value_very_good,
                        'trend_value_good' => $request->trend_value_good,
                        'trend_value_fair' => $request->trend_value_fair,
                        'review_status' => 2,
                        'reviewed_by' => auth()->id(),
                        'reviewed_on' => now(),
                        'modified_by' => auth()->id(),
                        'modified_on' => now(),
                    ];

                    PerformanceKpi::where('performance_kpis_id', $performance_kpis_id)
                        ->update($kpiData);
                    break;
            }

            PerformanceReviewDetail::create($reviewDetailData);

            DB::commit();
            return redirect()->route('performance-review.index')
                ->with('success', 'Performance review submitted successfully.');

        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()
                ->withInput()
                ->with('error', 'Failed to submit review: ' . $e->getMessage());
        }
    }

    // Helper method to create KPI history record
    private function createKpiHistory($kpiId)
    {
        $kpi = PerformanceKpi::find($kpiId);
        $history = PerformanceKpiHistory::create([
            'performance_kpi_id' => $kpiId,
            'original_data' => json_encode($kpi->toArray()),
            'created_by' => auth()->id(),
            'created_on' => now(),
        ]);

        return $history->performance_kpi_history_id;
    }
}
