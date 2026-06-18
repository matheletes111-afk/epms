<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\ObjectiveResource;
use App\Models\FiveYearPlan;
use App\Models\Objectives;
use App\Models\StrategyObjectiveHistory;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ObjectiveController extends Controller
{
    public function index()
    {
        $obj = ObjectiveResource::collection(Objectives::with('fiveyearplan')->get());

        return Inertia::render('Admin/Objectives', [
            'obj' => $obj
        ]);
    }

    public function create(Request $request)
    {
        $fiveyearPlans = FiveYearPlan::select('five_year_plan_id as id', 'five_year_plan_name')->get();

        return Inertia::render('Admin/ObjectiveCreate', [
            'fiveyearPlans' => $fiveyearPlans,
            'initialPlanId' => $request->query('plan_id')
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'five_year_plan' => 'required|exists:mst_five_year_plan,five_year_plan_id',
            'objective' => 'required|string|max:255',
            'objective_desc' => 'nullable|string',
        ]);

        $validated['created_by'] = auth()->id();

        Objectives::create($validated);

        return redirect()->route('create-strategy-plan', ['tab' => 'objective'])
            ->with('success', 'Objective added successfully!');
    }

    public function edit(Objectives $objective)
    {
        $fiveyearPlans = FiveYearPlan::select('five_year_plan_id as id', 'five_year_plan_name')->get();

        return Inertia::render('Admin/ObjectiveCreate', [
            'objective' => [
                'id' => $objective->id,
                'five_year_plan' => $objective->five_year_plan, // Ensure this is included
                'objective' => $objective->objective,
                'objective_desc' => $objective->objective_desc,
            ],
            'fiveyearPlans' => $fiveyearPlans
        ]);
    }


    public function update(Request $request, Objectives $objective)
    {
        $validated = $request->validate([
            'five_year_plan' => 'required|exists:mst_five_year_plan,five_year_plan_id',
            'objective' => 'required|string|max:255',
            'objective_desc' => 'nullable|string',
        ]);

        $validated['modified_by'] = auth()->id();
        $validated['modified_on'] = now();
        // Store in History Table BEFORE Updating
        StrategyObjectiveHistory::create([
            'stategy_objectives_id' => $objective->id,
            'five_year_plan_id' => $objective->five_year_plan,
            'objective' => $objective->objective,
            'objective_description' => $objective->objective_desc,
            'strategy_objective_created_by' => $objective->created_by,
            'strategy_objective_created_on' => now(),
            'created_by' => auth()->id(),
            'created_on' => now()
        ]);

        $objective->update($validated);

        return redirect()->route('create-strategy-plan', ['tab' => 'objective'])
            ->with('success', 'Objective updated successfully!');
    }

    public function destroy(Objectives $objective)
    {
        if ($objective->keyResults()->exists()) {
            return redirect()->route('create-strategy-plan', ['tab' => 'objective'])
                ->with('error', 'Cannot delete objective with existing key results.');
        }

        // Store history before deletion
        StrategyObjectiveHistory::create([
            'stategy_objectives_id' => $objective->id,
            'five_year_plan_id' => $objective->five_year_plan,
            'objective' => $objective->objective,
            'objective_description' => $objective->objective_desc,
            'strategy_objective_created_by' => $objective->created_by,
            'strategy_objective_created_on' => now(),
            'created_by' => auth()->id(),
            'created_on' => now()
        ]);

        try {

            // Now delete the objective
            $objective->delete();

            return redirect()->route('create-strategy-plan', ['tab' => 'objective'])
                ->with('success', 'Objective deleted successfully.');
        } catch (\Throwable $th) {
            return redirect()->route('create-strategy-plan', ['tab' => 'objective'])
                ->with('error', 'Something went wrong. Objective could not be deleted.');
        }
    }






}
