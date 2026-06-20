<?php

// app/Http/Controllers/PerformanceKeyresultController.php
namespace App\Http\Controllers;

use App\Models\FiveYearPlan;
use App\Models\Keyresult;
use App\Models\PerformanceKeyresult;
use App\Models\PerformanceObjective;
use App\Models\MstFinancialYear;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PerformanceKeyresultController extends Controller
{
    public function index()
    {
        $keyResults = PerformanceKeyresult::with(['PerformanceObjective.fiveYearPlan', 'PerformanceObjective.strategyKeyResult', 'financialYear'])
            ->get();

        return Inertia::render('Admin/PerformanceKeyresults/Index', [
            'keyResults' => $keyResults
        ]);
    }



    public function create(Request $request)
    {
        $fiveYearPlans = FiveYearPlan::all();
        $financialYears = MstFinancialYear::all();
        $keyResults = Keyresult::all();

        // Resolve performance_objective_id to strategy_key_results_id if provided
        $perfObjId = $request->query('performance_objective_id');
        $initialStrategyKeyResultId = null;
        if ($perfObjId) {
            $perfObj = PerformanceObjective::find($perfObjId);
            if ($perfObj) {
                $initialStrategyKeyResultId = $perfObj->strategy_key_results_id;
            }
        }

        return Inertia::render('Admin/PerformanceKeyresults/Form', [
            'objectives' => PerformanceObjective::all(),
            'financialYears' => $financialYears,
            'keyResults' => $keyResults,
            'initialFinancialYears' => $financialYears,
            'initialKeyResults' => $keyResults,
            'fiveYearPlans' => $fiveYearPlans,
            'initialPerformanceObjectiveId' => $initialStrategyKeyResultId ?? $perfObjId,
            'initialPlanId' => $request->query('plan_id'),
            'initialFiscalYearId' => $request->query('fiscal_year_id'),
            'isEditing' => false
        ]);
    }

    public function getKeyResultsByPlanPerformance($planId)
    {
        // First get all key results for the plan
        $keyResults = Keyresult::whereHas('fiveYearPlan', function ($query) use ($planId) {
            $query->where('five_year_plan_id', $planId); // Changed to five_year_plan_id
        })->get();

        // Filter key results to only include those referenced in PerformanceObjective
        $filteredKeyResults = $keyResults->filter(function ($keyResult) {
            return PerformanceObjective::where('strategy_key_results_id', $keyResult->id)->exists();
        })->values(); // values() reindexes the array

        return response()->json([
            'data' => $filteredKeyResults,
            'status' => 'success'
        ]);
    }

    public function store(Request $request)
    {

        $validated = $request->validate([
            // 'performance_objectives_id' => 'required|exists:tbl_performance_objectives,performance_objective_id',
            'fiscal_year_id' => 'required|exists:mst_fiscal_year,fiscal_year_id',
            'key_result' => 'required|string|max:255',
            'key_result_description' => 'nullable|string|max:1000',
        ]);

        // Find the related performance objective
        $performanceObjective = PerformanceObjective::where(
            'strategy_key_results_id',
            $request->performance_objectives_id
        )->firstOrFail();

        PerformanceKeyresult::create([
            'performance_objectives_id' => $performanceObjective->performance_objective_id,
            'fiscal_year_id' => $validated['fiscal_year_id'],
            'key_result' => $validated['key_result'],
            'key_result_description' => $validated['key_result_description'],
            'review_status' => 1,
            'created_by' => auth()->id(),
            'created_on' => now(),
        ]);

        return redirect()->route('performance.dashboard.index', [
            'tab' => 'keyresults',
            'planId' => $performanceObjective->five_year_plan_id,
            'fiscalYearId' => $validated['fiscal_year_id'],
            'departmentId' => $performanceObjective->department_id,
            'divisionId' => $performanceObjective->division_id,
            'objectiveId' => $performanceObjective->performance_objective_id,
        ])->with('success', 'Performance Key Result created successfully!');
    }

    public function show(PerformanceKeyresult $performanceKeyresult)
    {
        return Inertia::render('Admin/PerformanceKeyresults/Show', [
            'keyResult' => $performanceKeyresult->load(['PerformanceObjective', 'financialYear'])
        ]);
    }

    // In your PerformanceKeyresultController

    public function edit($id)
    {
        $keyResult = PerformanceKeyresult::with([
            'performanceObjective.fiveYearPlan',
            'financialYear'
        ])->findOrFail($id);
        
        $performanceObjective = Keyresult::where('id', $keyResult->performanceObjective->strategy_key_results_id)->first();

        $fiveYearPlans = FiveYearPlan::all();
        $financialYears = MstFinancialYear::all();
        $keyResults = Keyresult::all();


        return Inertia::render('Admin/PerformanceKeyresults/Form', [
            'performanceObjective' => [
                'id' => $keyResult->performance_objectives_id,
                'key_result' => $performanceObjective->key_result ?? null,
            ],
            'performanceKeyResult' => $keyResult,
            'fiveYearPlans' => $fiveYearPlans,
            'initialFinancialYears' => $financialYears,
            'initialKeyResults' => $keyResults,
            'isEditing' => true
        ]);
    }

    public function update(Request $request, $id)
    {
        $keyResult = PerformanceKeyresult::with([
            'performanceObjective.fiveYearPlan',
            'financialYear'
        ])->findOrFail($id);
        if ($keyResult->performance_objectives_id == $request->performance_objectives_id) {
            $keyResult->update([
                'performance_objectives_id' => $request->performance_objectives_id,
                'fiscal_year_id' => $request->fiscal_year_id,
                'key_result' => $request->key_result,
                'key_result_description' => $request->key_result_description,
                'modified_by' => auth()->id(),
                'modified_on' => now(),
            ]);

            return redirect()->route('performance.dashboard.index', [
                'tab' => 'keyresults',
                'planId' => $keyResult->performanceObjective->five_year_plan_id,
                'fiscalYearId' => $keyResult->fiscal_year_id,
                'departmentId' => $keyResult->performanceObjective->department_id,
                'divisionId' => $keyResult->performanceObjective->division_id,
                'objectiveId' => $keyResult->performance_objectives_id,
            ])->with('success', 'Performance Key Result updated successfully!');
        }
       $performanceObjectiveData =  PerformanceObjective::where('strategy_key_results_id', $request->performance_objectives_id)
            ->where('five_year_plan_id', $request->five_year_plan_id)
            ->where(function($q) use ($request) {
                $q->where('financial_year_id', $request->fiscal_year_id)
                  ->orWhere('financial_year_id', 0);
            })
            ->firstOrFail();
            
        $keyResult->update([
            'performance_objectives_id' => $performanceObjectiveData->performance_objective_id,
            'fiscal_year_id' => $request->fiscal_year_id,
            'key_result' => $request->key_result,
            'key_result_description' => $request->key_result_description,
            'modified_by' => auth()->id(),
            'modified_on' => now(),
        ]);
      

        

        return redirect()->route('performance.dashboard.index', [
            'tab' => 'keyresults',
            'planId' => $performanceObjectiveData->five_year_plan_id,
            'fiscalYearId' => $keyResult->fiscal_year_id,
            'departmentId' => $performanceObjectiveData->department_id,
            'divisionId' => $performanceObjectiveData->division_id,
            'objectiveId' => $keyResult->performance_objectives_id,
        ])->with('success', 'Performance Key Result updated successfully!');
    }



    public function destroy(PerformanceKeyresult $performanceKeyresult)
    {
        $performanceKeyresult->load('performanceObjective');
        $planId = $performanceKeyresult->performanceObjective->five_year_plan_id ?? null;
        $fiscalYearId = $performanceKeyresult->fiscal_year_id;
        $departmentId = $performanceKeyresult->performanceObjective->department_id ?? null;
        $divisionId = $performanceKeyresult->performanceObjective->division_id ?? null;
        $objectiveId = $performanceKeyresult->performance_objectives_id;

        $performanceKeyresult->delete();

        return redirect()->route('performance.dashboard.index', [
            'tab' => 'keyresults',
            'planId' => $planId,
            'fiscalYearId' => $fiscalYearId,
            'departmentId' => $departmentId,
            'divisionId' => $divisionId,
            'objectiveId' => $objectiveId,
        ])->with('success', 'Performance Key Result deleted successfully!');
    }
}