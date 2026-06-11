<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\FiveYearPlan;
use App\Models\Keyresult;
use App\Models\Kpi;
use App\Models\MstDepartment;
use App\Models\MstDivision;
use App\Models\MstFinancialYear;
use App\Models\PerformanceObjective;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PerformanceObjectiveController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $performanceObjectives = PerformanceObjective::with([
            'strategyKeyResult',
            'department',
            'division',
            'fiveYearPlan',
            'financialYear',
            'updatedBy',
            'createdBy',
        ])->get();

        $fiveYearPlans = FiveYearPlan::all();
        $departments = MstDepartment::all();
        $initialFinancialYears = $fiveYearPlans->isNotEmpty()
            ? MstFinancialYear::where('five_year_plan_id', $fiveYearPlans[0]->five_year_plan_id)->get()
            : collect();

        return Inertia::render('Admin/PerformanceObjectives/Index', [
            'performanceObjectives' => $performanceObjectives,
            'fiveYearPlans' => $fiveYearPlans,
            'departments' => $departments,
            'initialFinancialYears' => $initialFinancialYears,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $fiveYearPlans = FiveYearPlan::all();
        $financialYears = MstFinancialYear::all();
        $keyResults = Keyresult::all();

        return Inertia::render('Admin/PerformanceObjectives/PerformanceObjectiveForm', [
            'keyResults' => $keyResults,
            'departments' => MstDepartment::all(),
            'divisions' => MstDivision::all(),
            'fiveYearPlans' => $fiveYearPlans,
            'initialFinancialYears' => $financialYears,
            'initialKeyResults' => $keyResults,
            'users' => User::all(),
        ]);
    }

    public function getFinancialYearsByPlan($planId)
    {
        $financialYears = MstFinancialYear::whereHas('fiveYearPlan', function ($query) use ($planId) {
            $query->where('five_year_plan_id', $planId);
        })->get();

        return response()->json([
            'data' => $financialYears,
            'status' => 'success'
        ]);
    }

    public function getKeyResultsByPlan($planId)
    {
        $keyResults = Keyresult::whereHas('fiveYearPlan', function ($query) use ($planId) {
            $query->where('five_year_plan', $planId);
        })->get();

        return response()->json([
            'data' => $keyResults,
            'status' => 'success'
        ]);
    }
    // public function getKeyResultsByObjective($planId,$obj)
    // {
    //     $keyResults = Keyresult::whereHas('fiveYearPlan', function ($query) use ($planId, $obj) {
    //         $query->where('five_year_plan', $planId)->where('objective_id', $obj);
    //     })->get();

    //     return response()->json([
    //         'data' => $keyResults,
    //         'status' => 'success'
    //     ]);
    // }
     public function getKeyResultsByObjective($planId, $objectiveId)
    {
        try {
            // Validate the plan exists
            $plan = FiveYearPlan::findOrFail($planId);
            
            // Get key results for the specific objective
            $keyResults = KeyResult::where('five_year_plan', $planId)
                ->where('objective_id', $objectiveId)
                ->with('objective') // Eager load the objective relationship
                ->get()
                ->map(function ($kr) {
                    return [
                        'id' => $kr->id,
                        'key_result' => $kr->key_result,
                        'key_result_desc' => $kr->key_result_desc,
                        'objective_title' => $kr->objective->objective ?? 'N/A',
                        // Add other fields as needed
                    ];
                });
            
            // Return JSON response (not Inertia response for API calls)
            return response()->json([
                'data' => $keyResults,
                'status' => 'success'
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'data' => [],
                'status' => 'error',
                'message' => 'Failed to fetch key results: ' . $e->getMessage()
            ], 500);
        }
    }

    public function getKPIsByKeyResult($planId, $objectiveId, $keyResultId)
    {
        try {
            // Validate the plan exists
            $plan = FiveYearPlan::findOrFail($planId);
            
            // Get KPIs for the specific key result
            $kpis = Kpi::where('five_year_plan', $planId)
                ->where('objective_id', $objectiveId)
                ->where('keyresult_id', $keyResultId)
                ->with(['objective', 'keyResult']) // Eager load relationships
                ->get()
                ->map(function ($kpi) {
                    return [
                        'id' => $kpi->id,
                        'kpi' => $kpi->kpi,
                        'kpi_desc' => $kpi->kpi_desc,
                        'objective_title' => $kpi->objective->objective ?? 'N/A',
                        'key_result_title' => $kpi->keyResult->key_result ?? 'N/A',
                        // Add other fields as needed
                    ];
                });
            
            // Return JSON response
            return response()->json([
                'data' => $kpis,
                'status' => 'success'
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'data' => [],
                'status' => 'error',
                'message' => 'Failed to fetch KPIs: ' . $e->getMessage()
            ], 500);
        }
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'strategy_key_results_id' => 'required',
            'five_year_plan_id' => 'required|exists:mst_five_year_plan,five_year_plan_id',
            'fiscal_year_id' => 'required|exists:mst_fiscal_year,fiscal_year_id',
            'department_id' => 'required|exists:mst_departments,department_id',
            'division_id' => 'nullable|exists:mst_divisions,division_id',
        ]);

        $performanceObjective = PerformanceObjective::create([
            'strategy_key_results_id' => $validated['strategy_key_results_id'],
            'five_year_plan_id' => $validated['five_year_plan_id'],
            'financial_year_id' => $validated['fiscal_year_id'],
            'department_id' => (string)$validated['department_id'],
            'responsible_departments' => [(string)$validated['department_id']],
            'division_id' => $validated['division_id'] ?? null,
            'review_status' => 1,
            'created_by' => auth()->id(),
            'created_on' => now(),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return redirect()->route('performance.dashboard.index')
            ->with('success', 'Performance Objective created successfully!');
    }
    /**
     * Display the specified resource.
     */
    public function show(PerformanceObjective $performanceObjective)
    {
        return Inertia::render('Admin/PerformanceObjectives/Show', [
            'performanceObjective' => $performanceObjective->load([
                'strategyKeyResult',
                'department',
                'division',
                'fiveYearPlan',
                'financialYear',
                'updatedBy',
                'createdBy',
            ]),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(PerformanceObjective $performanceObjective)
    {
        $keyResults = Keyresult::all();
        $departments = MstDepartment::all();
        $divisions = MstDivision::all();
        $fiveYearPlans = FiveYearPlan::all();
        $financialYears = MstFinancialYear::all();
        $users = User::all();

        return Inertia::render('Admin/PerformanceObjectives/PerformanceObjectiveForm', [
            'performanceObjective' => $performanceObjective,
            'keyResults' => $keyResults,
            'departments' => $departments,
            'divisions' => $divisions,
            'fiveYearPlans' => $fiveYearPlans,
            'financialYears' => $financialYears,
            'fiscal_year_id' => $performanceObjective->financial_year_id,
            'users' => $users,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, PerformanceObjective $performanceObjective)
    {
        $validated = $request->validate([
            'strategy_key_results_id' => 'required|exists:tbl_keyresults,id',
            // 'department_id' => 'required|exists:mst_departments,id',
            // 'division_id' => 'required|exists:mst_divisions,id',
            'five_year_plan_id' => 'required|exists:mst_five_year_plans,id',
            'financial_year_id' => 'required|exists:mst_financial_years,id',
            // 'review_status' => 'nullable|string|max:255',
        ]);
        $user = auth()->user();
        $validated['department_id'] = $user->department_id;
        $validated['division_id'] = $user->division_id;
        $validated['review_status'] = 1;
        $validated['updated_by'] = auth()->id();
        $validated['updated_on'] = now();

        $performanceObjective->update($validated);

        return redirect()->route('performance.dashboard.index')
            ->with('success', 'Performance Objective updated successfully!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(PerformanceObjective $performanceObjective)
    {
        $performanceObjective->delete();

        return redirect()->route('performance.dashboard.index')
            ->with('success', 'Performance Objective deleted successfully!');
    }

    public function approval($departmentId, $divisionId, Request $request)
    {
        // dd($request->all());
        // Get additional parameters from query string
        $planId = $request->query('plan_id');
        $financialYearId = $request->query('financial_year_id');

        // Fetch objectives that have at least one KPI linked to the department and fiscal year via Key Result
        $objectives = PerformanceObjective::with([
            'strategyKeyResult',
            'fiveYearPlan',
            'financialYear',
            'performanceKeyResults.performanceKpis' => function ($query) {
                // You can add KPI filtering here if needed
            }
        ])
        ->where('five_year_plan_id', $planId)
        // ->where('financial_year_id', $financialYearId) // Removed to allow Objectives without fiscal year
        ->whereExists(function ($query) use ($departmentId, $financialYearId) {
            $query->select(\Illuminate\Support\Facades\DB::raw(1))
                ->from('tbl_performance_key_results')
                ->join('key_result_departments', 'tbl_performance_key_results.performance_key_results_id', '=', 'key_result_departments.keyresult_id')
                ->whereColumn('tbl_performance_objectives.performance_objective_id', 'tbl_performance_key_results.performance_objectives_id')
                ->where('key_result_departments.department_id', $departmentId)
                ->where('tbl_performance_key_results.fiscal_year_id', $financialYearId);
        })
        ->get();

        return inertia('Admin/PerformanceKpis/PerformanceKPIsApproval', [
            'department_id' => $departmentId,
            'division_id' => $divisionId,
            'plan_id' => $planId,
            'financial_year_id' => $financialYearId,
            'objectives' => $objectives,
            'department_name' => $request->department_name,
            'division_name' => $request->division_name,
            'plan_name' => $request->plan_name,
            'financial_year' => $request->financial_year,
        ]);
    }

}
