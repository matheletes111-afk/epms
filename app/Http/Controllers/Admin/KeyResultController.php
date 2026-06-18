<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\KeyresultResource;
use App\Http\Resources\ObjectiveResource;
use App\Models\FiveYearPlan;
use App\Models\Keyresult;
use App\Models\KeyResultDepartment;
use App\Models\MstDepartment;
use App\Models\Objectives;
use App\Models\StrategyKeyResultsHistory;
use Illuminate\Http\Request;
use Inertia\Inertia;

class KeyResultController extends Controller
{
    public function index()
    {
        $keyres = KeyresultResource::collection(Keyresult::with('objective', 'fiveyearplan')->get());
        return inertia('Admin/Keyresults', ['keyres' => $keyres]);
    }


    public function create(Request $request)
    {
        $fiveyearPlans = FiveYearPlan::select('five_year_plan_id as id', 'five_year_plan_name')
            ->withCount('objectives')
            ->get();

        // Get plan_id from request or fallback to the first plan
        $initialPlanId = $request->query('plan_id') ?? ($fiveyearPlans->first()->id ?? null);
        
        // Get objective_id from request
        $initialObjectiveId = $request->query('objective_id');

        // Get departments and format them for the select dropdown
        $departments = MstDepartment::select('department_id as value', 'department_name as label')
            ->get()
            ->toArray();

        // Get initial objectives if plan exists
        $objectives = $initialPlanId
            ? ObjectiveResource::collection(
                Objectives::with('fiveyearplan')
                    ->where('five_year_plan', $initialPlanId)
                    ->get()
            )
            : collect();

        return Inertia::render('Admin/KeyresultCreate', [
            'objectives' => $objectives,
            'fiveyearPlans' => $fiveyearPlans,
            'initialPlanId' => $initialPlanId,
            'initialObjectiveId' => $initialObjectiveId,
            'departments' => $departments // Pass formatted department options
        ]);
    }

    public function getObjectivesByPlan($planId)
    {
        $objectives = Objectives::with('fiveyearplan')
            ->where('five_year_plan', $planId)
            ->get();

        return ObjectiveResource::collection($objectives);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'five_year_plan' => 'required|exists:mst_five_year_plan,five_year_plan_id',
            'objective_id' => 'required|exists:objectives,id',
            'key_result' => 'required|string',
            'key_result_desc' => 'nullable|string',
            'responsible_department_data' => 'required|array'
        ]);

        $keyresult_department = $request->input('responsible_department_data');

        // Extract just department IDs for the responsible_department field (array)
        $res_depart = array_map(function ($item) {
            return $item['value'];
        }, $keyresult_department);

        // Save JSON encoded department list in the main table
        $validated['responsible_department'] = json_encode($res_depart);
        $validated['created_by'] = auth()->id();

        // Create KeyResult and store its instance
        $keyResult = KeyResult::create($validated);

        // Auto-create PerformanceObjective
        \App\Models\PerformanceObjective::create([
            'strategy_key_results_id' => $keyResult->id,
            'five_year_plan_id' => $validated['five_year_plan'],
            'department_id' => $res_depart[0] ?? null,
            'responsible_departments' => $res_depart,
            'division_id' => 0, // Added to satisfy DB requirement
            'financial_year_id' => 0, // Added to satisfy DB requirement
            'created_by' => auth()->id(),
            'created_on' => now(),
        ]);

        // Save department-wise data
        foreach ($keyresult_department as $item) {
            KeyResultDepartment::create([
                'keyresult_id' => $keyResult->id,
                'department_id' => $item['value'],
                'weightage' => $item['weightage'] ?? 0,
                'remarks' => $item['remarks'] ?? null,
            ]);
        }

        return redirect()->route('create-strategy-plan', ['tab' => 'keyResult'])->with('success', 'Key result added successfully!');
    }


    public function edit(Keyresult $keyresult)
    {
        $fiveyearPlans = FiveYearPlan::select('five_year_plan_id as id', 'five_year_plan_name')->get();

        // Get departments and format them for the select dropdown
        $departments = MstDepartment::select('department_id as value', 'department_name as label')
            ->get()
            ->toArray();

        $keyresult_departments = KeyResultDepartment::where('keyresult_id', $keyresult->id)
            ->get()
            ->map(function ($item) {
                return [
                    'value' => $item->department_id,
                    'weightage' => $item->weightage,
                    'remarks' => $item->remarks,
                ];
            });


        $objectives = ObjectiveResource::collection(Objectives::all());
        return Inertia::render('Admin/KeyresultCreate', [
            'keyresult' => [
                'id' => $keyresult->id,
                'five_year_plan' => $keyresult->five_year_plan,
                'objective_id' => $keyresult->objective_id,
                'key_result' => $keyresult->key_result,
                'key_result_desc' => $keyresult->key_result_desc,
                'responsible_department' => $keyresult->responsible_department,
            ],
            'fiveyearPlans' => $fiveyearPlans,
            'objectives' => $objectives,
            'departments' => $departments,
            'responsible_department_data' => $keyresult_departments
        ]);
    }


    public function update(Request $request, Keyresult $keyresult)
    {
        $validated = $request->validate([
            'five_year_plan' => 'required|exists:mst_five_year_plan,five_year_plan_id',
            'objective_id' => 'required|exists:objectives,id',
            'key_result' => 'required|string|max:255',
            'key_result_desc' => 'nullable|string',
            'responsible_department_data' => 'nullable|array',
            'responsible_department_data.*.value' => 'required|integer',
            'responsible_department_data.*.weightage' => 'nullable|numeric',
            'responsible_department_data.*.remarks' => 'nullable|string',
        ]);

        $validated['modified_by'] = auth()->id();
        $validated['modified_on'] = now();

        // Store just department IDs as JSON string
        $departmentIDs = collect($request->responsible_department_data)->pluck('value')->toArray();
        $validated['responsible_department'] = json_encode($departmentIDs);

        // Keep history
        StrategyKeyResultsHistory::create([
            'strategy_key_results_id' => $keyresult->id,
            'strategy_objectives_id' => $keyresult->objective_id,
            'five_year_plan_id' => $keyresult->five_year_plan,
            'key_result' => $keyresult->key_result,
            'key_result_description' => $keyresult->key_result_desc,
            'strategy_key_results_created_by' => $keyresult->created_by,
            'strategy_key_results_created_on' => now(),
            'created_by' => auth()->id(),
            'created_on' => now()
        ]);

        // Update key result
        $keyresult->update($validated);

        // Sync key result departments
        KeyResultDepartment::where('keyresult_id', $keyresult->id)->delete();

        foreach ($request->responsible_department_data as $item) {
            KeyResultDepartment::create([
                'keyresult_id' => $keyresult->id,
                'department_id' => $item['value'],
                'weightage' => $item['weightage'] ?? 0,
                'remarks' => $item['remarks'] ?? null,
            ]);
        }

        return redirect()->route('create-strategy-plan', ['tab' => 'keyResult'])->with('success', 'Key result updated successfully!');
    }


    public function destroy(Keyresult $keyresult)
    {
        $keyresult->delete();

        return redirect()->route('create-strategy-plan', ['tab' => 'keyResult'])
            ->with('success', 'Key result deleted successfully.');
    }

}
