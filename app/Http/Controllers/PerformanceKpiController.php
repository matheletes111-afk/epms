<?php

namespace App\Http\Controllers;

use App\Models\FiveYearPlan;
use App\Models\MstDepartment;
use App\Models\MstDivision;
use App\Models\MstFinancialYear;
use App\Models\PerformanceKpi;
use App\Models\PerformanceKeyresult;
use App\Models\PerformanceObjective;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class PerformanceKpiController extends Controller
{
    public function index()
    {
        $kpis = PerformanceKpi::with([
            'performanceKeyResult.performanceObjective.fiveYearPlan',
            'performanceKeyResult.financialYear',
            'creator',
            'reviewer'
        ])
            ->get();

        return Inertia::render('Admin/PerformanceKpis/Index', [
            'kpis' => $kpis
        ]);
    }

    public function getDivisionsByDepartment($departmentId)
    {
        $divisions = MstDivision::with('department')
            ->where('department_id', $departmentId)
            ->get();

        return response()->json([
            'data' => $divisions,
            'status' => 'success'
        ]);
    }

    public function getKeyResultsByobjectivePerformance($objectiveId)
    {
        $PerformanceObjectiveData = PerformanceObjective::select('performance_objective_id')->where('strategy_key_results_id', $objectiveId)->pluck('performance_objective_id');

        // dd($PerformanceObjectiveData);
        $keyResults = PerformanceKeyresult::with([
            'PerformanceObjective.fiveYearPlan',
            'PerformanceObjective.strategyKeyResult',
            'financialYear'
        ])->whereIn('performance_objectives_id', $PerformanceObjectiveData)->get(); // Ensure correct column name
        return response()->json([
            'data' => $keyResults,
            'status' => 'success'
        ]);
    }

    public function create(Request $request)
    {
        $fiveYearPlans = FiveYearPlan::all();
        $financialYears = MstFinancialYear::all();
        $initialKeyResults = collect();

        // Capture initial values from request
        $initialPlanId = $request->query('plan_id');
        $initialFiscalYearId = $request->query('fiscal_year_id');
        $perfObjId = $request->query('performance_objective_id');
        $initialKeyResultId = $request->query('performance_key_result_id');

        // Resolve performance_objective_id to strategy_key_results_id if provided
        $initialStrategyKeyResultId = null;
        if ($perfObjId) {
            $perfObj = PerformanceObjective::find($perfObjId);
            if ($perfObj) {
                $initialStrategyKeyResultId = $perfObj->strategy_key_results_id;
            }
        }

        return Inertia::render('Admin/PerformanceKpis/Form', [
            'fiveYearPlans' => $fiveYearPlans,
            'initialFinancialYears' => $financialYears,
            'initialKeyResults' => $initialKeyResults,
            'initialPlanId' => $initialPlanId,
            'initialFiscalYearId' => $initialFiscalYearId,
            'initialPerformanceObjectiveId' => $initialStrategyKeyResultId ?? $perfObjId,
            'initialPerformanceKeyResultId' => $initialKeyResultId,
            'isEditing' => false
        ]);
    }



    public function store(Request $request)
    {
        $validated = $request->validate([
            'performance_key_results_id' => 'required|exists:tbl_performance_key_results,performance_key_results_id',
            'key_performance_indicator' => 'required|string|max:2000',
            'kpi_description' => 'required|string|max:5000',
            'kpi_weightage' => 'required|numeric|between:0,100',
            'base_line_value' => 'required|string|max:500',
            'baseline_description' => 'nullable|string|max:2000',
            'target_value' => 'required|string|max:500',
            'target_description' => 'nullable|string|max:2000',
            'trend_value_outstanding' => 'nullable|numeric',
            'trend_value_very_good' => 'nullable|numeric',
            'trend_value_good' => 'nullable|numeric',
            'trend_value_fair' => 'nullable|numeric',
            'capital_budget' => 'nullable|numeric',
            'current_budget' => 'nullable|numeric',
            'data_source' => 'nullable|string|max:5000',
            'measurement_unit' => 'nullable|string|in:Percentage,Number,Working Hour,Working Day,Process,Timeline',
        ]);

        PerformanceKpi::create([
            'performance_key_results_id' => $validated['performance_key_results_id'],
            'key_performance_indicator' => $validated['key_performance_indicator'],
            'kpi_description' => $validated['kpi_description'],
            'kpi_weightage' => $validated['kpi_weightage'],
            'base_line_value' => $validated['base_line_value'],
            'baseline_description' => $validated['baseline_description'] ?? null,
            'target_value' => $validated['target_value'],
            'target_description' => $validated['target_description'] ?? null,
            'trend_value_outstanding' => $validated['trend_value_outstanding'] ?? null,
            'trend_value_very_good' => $validated['trend_value_very_good'] ?? null,
            'trend_value_good' => $validated['trend_value_good'] ?? null,
            'trend_value_fair' => $validated['trend_value_fair'] ?? null,
            'capital_budget' => $validated['capital_budget'] ?? null,
            'current_budget' => $validated['current_budget'] ?? null,
            'data_source' => $validated['data_source'] ?? null,
            'measurement_unit' => $validated['measurement_unit'] ?? null,
            'created_by' => auth()->id(),
            'created_on' => now(),
        ]);

        $performanceKeyResult = PerformanceKeyresult::with('performanceObjective')->findOrFail($validated['performance_key_results_id']);

        return redirect()->route('performance.dashboard.index', [
            'tab' => 'kpis',
            'planId' => $performanceKeyResult->performanceObjective->five_year_plan_id ?? null,
            'fiscalYearId' => $performanceKeyResult->fiscal_year_id,
            'departmentId' => $performanceKeyResult->performanceObjective->department_id ?? null,
            'divisionId' => $performanceKeyResult->performanceObjective->division_id ?? null,
            'objectiveId' => $performanceKeyResult->performance_objectives_id,
            'keyResultId' => $performanceKeyResult->performance_key_results_id,
        ])->with('success', 'Performance KPI created successfully!');
    }

    public function edit(PerformanceKpi $performanceKpi)
    {
        $fiveYearPlans = FiveYearPlan::all();

        // Get initial financial years for the KPI's plan
        $initialFinancialYears = MstFinancialYear::where(
            'five_year_plan_id',
            $performanceKpi->performanceKeyResult->performanceObjective->five_year_plan_id
        )->get();

        // Get initial key results for the KPI's objective
        $initialKeyResults = PerformanceKeyresult::with([
            'performanceObjective.fiveYearPlan',
            'performanceObjective.strategyKeyResult',
            'financialYear'
        ])
            ->where('performance_objectives_id', $performanceKpi->performanceKeyResult->performance_objectives_id)
            ->get();

        return Inertia::render('Admin/PerformanceKpis/Form', [
            'performanceKpi' => $performanceKpi->load([
                'performanceKeyResult.performanceObjective.fiveYearPlan',
                'performanceKeyResult.performanceObjective.strategyKeyResult',
                'performanceKeyResult.financialYear'
            ]),
            'fiveYearPlans' => $fiveYearPlans,
            'initialFinancialYears' => $initialFinancialYears,
            'initialKeyResults' => $initialKeyResults,
            'isEditing' => true
        ]);
    }

    public function update(Request $request, PerformanceKpi $performanceKpi)
    {
        // dd($request->all());
        $validated = $request->validate([
            'performance_key_results_id' => 'required|exists:tbl_performance_key_results,performance_key_results_id',
            'key_performance_indicator' => 'required|string|max:2000',
            'kpi_description' => 'required|string|max:5000',
            'kpi_weightage' => 'required|numeric|between:0,100',
            'base_line_value' => 'required|string|max:500',
            'baseline_description' => 'nullable|string|max:2000',
            'target_value' => 'required|string|max:500',
            'target_description' => 'nullable|string|max:2000',
            'trend_value_outstanding' => 'nullable|numeric',
            'trend_value_very_good' => 'nullable|numeric',
            'trend_value_good' => 'nullable|numeric',
            'trend_value_fair' => 'nullable|numeric',
            'capital_budget' => 'nullable|numeric',
            'current_budget' => 'nullable|numeric',
            'data_source' => 'nullable|string|max:5000',
            'measurement_unit' => 'nullable|string|in:Percentage,Number,Working Hour,Working Day,Process,Timeline',
        ]);

        $performanceKpi->update([
            'performance_key_results_id' => $validated['performance_key_results_id'],
            'key_performance_indicator' => $validated['key_performance_indicator'],
            'kpi_description' => $validated['kpi_description'],
            'kpi_weightage' => $validated['kpi_weightage'],
            'base_line_value' => $validated['base_line_value'],
            'baseline_description' => $validated['baseline_description'] ?? null,
            'target_value' => $validated['target_value'],
            'target_description' => $validated['target_description'] ?? null,
            'trend_value_outstanding' => $validated['trend_value_outstanding'] ?? null,
            'trend_value_very_good' => $validated['trend_value_very_good'] ?? null,
            'trend_value_good' => $validated['trend_value_good'] ?? null,
            'trend_value_fair' => $validated['trend_value_fair'] ?? null,
            'capital_budget' => $validated['capital_budget'] ?? null,
            'current_budget' => $validated['current_budget'] ?? null,
            'data_source' => $validated['data_source'] ?? null,
            'measurement_unit' => $validated['measurement_unit'] ?? null,
            'modified_by' => auth()->id(),
            'modified_on' => now(),
        ]);

        $performanceKeyResult = PerformanceKeyresult::with('performanceObjective')->findOrFail($validated['performance_key_results_id']);

        return redirect()->route('performance.dashboard.index', [
            'tab' => 'kpis',
            'planId' => $performanceKeyResult->performanceObjective->five_year_plan_id ?? null,
            'fiscalYearId' => $performanceKeyResult->fiscal_year_id,
            'departmentId' => $performanceKeyResult->performanceObjective->department_id ?? null,
            'divisionId' => $performanceKeyResult->performanceObjective->division_id ?? null,
            'objectiveId' => $performanceKeyResult->performance_objectives_id,
            'keyResultId' => $performanceKeyResult->performance_key_results_id,
        ])->with('success', 'Performance KPI updated successfully!');
    }

    public function destroy(PerformanceKpi $performanceKpi)
    {
        $performanceKeyResult = PerformanceKeyresult::with('performanceObjective')->findOrFail($performanceKpi->performance_key_results_id);
        
        $planId = $performanceKeyResult->performanceObjective->five_year_plan_id ?? null;
        $fiscalYearId = $performanceKeyResult->fiscal_year_id;
        $departmentId = $performanceKeyResult->performanceObjective->department_id ?? null;
        $divisionId = $performanceKeyResult->performanceObjective->division_id ?? null;
        $objectiveId = $performanceKeyResult->performance_objectives_id;
        $keyResultId = $performanceKeyResult->performance_key_results_id;

        $performanceKpi->delete();

        return redirect()->route('performance.dashboard.index', [
            'tab' => 'kpis',
            'planId' => $planId,
            'fiscalYearId' => $fiscalYearId,
            'departmentId' => $departmentId,
            'divisionId' => $divisionId,
            'objectiveId' => $objectiveId,
            'keyResultId' => $keyResultId,
        ])->with('success', 'Performance KPI deleted successfully!');
    }

    public function review(Request $request, PerformanceKpi $performanceKpi)
    {
        $validated = $request->validate([
            'review_status' => 'required|integer',
            'reason' => 'nullable|string|max:1000',
            'remarks' => 'nullable|string|max:1000',
        ]);

        $performanceKpi->update([
            'review_status' => $validated['review_status'],
            'reason' => $validated['reason'] ?? null,
            'remarks' => $validated['remarks'] ?? null,
            'reviewed_by' => auth()->id(),
            'reviewed_on' => now(),
        ]);

        return redirect()->route('performance-kpis.show', $performanceKpi)
            ->with('success', 'KPI review submitted successfully!');
    }

    public function show(PerformanceKpi $performanceKpi)
    {
        $performanceKpi->load([
            'performanceKeyResult.performanceObjective.fiveYearPlan',
            'performanceKeyResult.financialYear',
            'creator',
            'reviewer',
            'modifier'
        ]);

        return Inertia::render('Admin/PerformanceKpis/Show', [
            'kpi' => $performanceKpi
        ]);
    }

    public function showPerformancePlans()
    {
        return Inertia::render('Admin/PerformanceKpis/Plans', [
            'kpi' => ""
        ]);
    }

    // public function performancePlanApproval()
    // {
    //     $fiveYearPlans = FiveYearPlan::all();
    //     $financialYears = MstFinancialYear::all();
    //     $departments = MstDepartment::all();
    //     $divisions = MstDivision::with('department')->get();

    //     return Inertia::render('Admin/PerformanceKpis/PlanApproval', [
    //         'fiveYearPlans' => $fiveYearPlans,
    //         'initialFinancialYears' => $financialYears,
    //         'departments' => $departments,
    //         'divisions' => $divisions,
    //     ]);
    // }

   public function performancePlanApproval(Request $request)
{
    $user = auth()->user();

    // Get logged-in user's department and division details
    $department = $user->department_id ? MstDepartment::find($user->department_id) : null;
    $division = $user->division_id ? MstDivision::find($user->division_id) : null;

    // Fetch all five-year plans
    $fiveYearPlans = FiveYearPlan::all();

    // Get financial years for the first five-year plan (for initial dropdown)
    $initialFinancialYears = $fiveYearPlans->isNotEmpty()
        ? MstFinancialYear::where('five_year_plan_id', $fiveYearPlans[0]->five_year_plan_id)->get()
        : collect();

    // Get performance key results for the first plan (if any)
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

    // Get KPIs for those key results
    $initialKPIs = $initialKeyResults->isNotEmpty()
        ? PerformanceKpi::whereIn(
            'performance_key_results_id',
            $initialKeyResults->pluck('performance_key_results_id')
        )->get()
        : collect();

    // ✅ Divisions for the table, all divisions
    $divisions = MstDivision::with('department')->get();

    return Inertia::render('Admin/PerformanceKpis/PlanApproval', [
        'fiveYearPlans' => $fiveYearPlans,
        'initialFinancialYears' => $initialFinancialYears,
        'initialKeyResults' => $initialKeyResults,
        'initialKPIs' => $initialKPIs,

        // Prefill Department & Division for the logged-in user
        'prefilledDepartmentId' => $user->department_id,
        'prefilledDivisionId' => $user->division_id,
        'prefilledDepartmentName' => $department?->department_name,
        'prefilledDivisionName' => $division?->division_name,

        // ✅ Pass divisions list for the bottom table
        'divisions' => $divisions,
    ]);
}


    public function getDepartmentsByPlanYear(Request $request)
    {
        $planId = $request->input('planId');
        $yearId = $request->input('yearId');

        if (!$planId || !$yearId) {
            return response()->json(['data' => []]);
        }

        $departments = DB::table('tbl_performance_objectives')
            ->join('keyresults', 'tbl_performance_objectives.strategy_key_results_id', '=', 'keyresults.id')
            ->where('tbl_performance_objectives.five_year_plan_id', $planId)
            ->where('tbl_performance_objectives.financial_year_id', $yearId)
            ->whereNotNull('keyresults.responsible_department')
            ->select('keyresults.responsible_department')
            ->distinct()
            ->get();

        // Assuming responsible_department is an ID mapping to mst_departments.department_id
        $departmentIds = $departments->pluck('responsible_department');

        $departmentData = \App\Models\MstDepartment::whereIn('department_id', $departmentIds)->get();

        return response()->json([
            'data' => $departmentData
        ]);
    }

    public function reviewSubmitted($performanceKpi, $department_id, $division_id, $plan_id, $financial_year_id)
    {
        // dd($performanceKpi, $department_id, $division_id, $plan_id, $financial_year_id);
        $performanceKpi = PerformanceKpi::with([
            'performanceKeyResult.performanceObjective.fiveYearPlan',
            'performanceKeyResult.performanceObjective.strategyKeyResult',
            'performanceKeyResult.financialYear',
            'creator',
            'reviewer'
        ])->findOrFail($performanceKpi);

        return Inertia::render('Admin/PerformanceKpis/ReviewSubmittedForm', [
            'kpi' => $performanceKpi,
            'department_id' => $department_id,
            'division_id' => $division_id,
            'plan_id' => $plan_id,
            'financial_year_id' => $financial_year_id
        ]);
    }

    public function reviewSubmittedWithStatus(Request $request)
    {
        // dd($request->all());
        $validated = $request->validate([
            'performance_kpis_id' => 'required|exists:tbl_performance_kpis,performance_kpis_id',
            // 'review_status' => 'required',
            'reason' => 'nullable|string|max:1000',
            'remarks' => 'nullable|string|max:1000',
        ]);

        $performanceKpi = PerformanceKpi::findOrFail($validated['performance_kpis_id']);

        $performanceKpi->update([
            'review_status' => $validated['review_status'] ?? 1,
            'reason' => $validated['reason'] ?? null,
            'remarks' => $validated['remarks'] ?? null,
            'reviewed_by' => auth()->id(),
            'reviewed_on' => now(),
        ]);

        return redirect()->route('performance.plans.approval')
            ->with('success', 'KPI review submitted successfully!');
    }
}