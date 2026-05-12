<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\KeyresultResource;
use App\Http\Resources\KpiResource;
use App\Http\Resources\ObjectiveResource;
use App\Models\FiveYearPlan;
use App\Models\Keyresult;
use App\Models\Kpi;
use App\Models\Objectives;
use App\Models\StrategyUpdate;
use App\Models\StrategyUpdateHistory;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StrategyUpdateController extends Controller
{
    // public function index()
    // {
    //     $updates = StrategyUpdate::with(['kpi', 'status', 'updatedBy'])->get();
    //     $fiveyearPlans = FiveYearPlan::select('five_year_plan_id as id', 'five_year_plan_name')->get();
    //     return inertia('Admin/StrategyUpdate', ['updates' => $updates, 'fiveyearPlans' => $fiveyearPlans]);
    // }

    // public function index()
    // {
    //     $fiveYearPlans = FiveYearPlan::with('objectives.keyResults.kpis.strategyUpdate')->get();
    //     return inertia('Admin/StrategyUpdate', ['fiveYearPlans' => $fiveYearPlans]);
    // }

    public function index(Request $request)
    {
        $fiveYearPlanId = $request->input('fiveyearplan');
        $query = FiveYearPlan::with('objectives.keyResults.kpis.strategyUpdate');

        if ($fiveYearPlanId) {

            $query->where('five_year_plan_id', $fiveYearPlanId);
        }

        $fiveYearPlans = $query->get();

        return inertia('Admin/StrategyUpdate', ['fiveYearPlans' => $fiveYearPlans]);
    }


    /**
     * Show the form for creating a new strategy update.
     */
    public function create()
    {
        return view('strategy_updates.create');
    }

    /**
     * Store a newly created strategy update in the database.
     */
    public function store(Request $request)
    {
        $request->validate([
            'kpi_id' => 'required|exists:tbl_strategy_kpis,id',
            'achieved_value' => 'nullable|string|max:500',
            'achieved_status' => 'required|exists:mst_status,id',
            'update_remarks' => 'nullable|string|max:5000',
            'updated_by' => 'required|exists:users,id',
            'updated_on' => 'required|date',
        ]);

        StrategyUpdate::create($request->all());

        return redirect()->route('strategy-updates.index')->with('success', 'Strategy update added successfully.');
    }

    /**
     * Show the form for editing a strategy update.
     */
    public function edit(Request $request, StrategyUpdate $strategyUpdate)
    {

        $strategyUpdate = StrategyUpdate::findOrFail($strategyUpdate->strategic_kpi_update_id);
        $kpi = KpiResource::collection(Kpi::all());
        $fiveyearPlans = FiveYearPlan::select('five_year_plan_id as id', 'five_year_plan_name')->get();
        $objectives = ObjectiveResource::collection(Objectives::all());
        $keyres = KeyresultResource::collection(Keyresult::all());

        return Inertia::render('Admin/StrategyUpdateCreate', [
            'strategyUpdate' => [
                'id' => $strategyUpdate->strategic_kpi_update_id,
                'kpi' => $strategyUpdate->kpi_id,
                'achieved_value' => $strategyUpdate->achieved_value,
                'achieved_status' => $strategyUpdate->achieved_status,
                'update_remarks' => $strategyUpdate->update_remarks,
            ],
            'fiveyearPlans' => $fiveyearPlans,
            'objectives' => $objectives,
            'keyres' => $keyres,
            'kpi' => $kpi,
        ]);
    }

    public function show($id)
    {
        $strategyUpdate = StrategyUpdate::where('kpi_id', $id)->first();
        $kpiData = Kpi::findOrFail($id);
        $kpi = KpiResource::collection(Kpi::all());
        $fiveyearPlans = FiveYearPlan::select('five_year_plan_id as id', 'five_year_plan_name')->get();
        $objectives = ObjectiveResource::collection(Objectives::all());
        $keyres = KeyresultResource::collection(Keyresult::all());

        if (!$strategyUpdate) {
            return Inertia::render('Admin/StrategyUpdateCreate', [
                'strategyUpdate' => [
                    'kpi_id' => $id,
                ],
                'kpiData' => [
                    'id' => $kpiData->id,
                    'five_year_plan' => $kpiData->five_year_plan,
                    'objective_id' => $kpiData->objective_id,
                    'keyresult_id' => $kpiData->keyresult_id,
                    'kpi' => $kpiData->kpi,
                    'kpi_desc' => $kpiData->kpi_desc,
                    'weightage' => $kpiData->weightage,
                    'baseline' => $kpiData->baseline,
                    'baseline_year' => $kpiData->baseline_year,
                    'target' => $kpiData->target,
                    'target_year' => $kpiData->target_year,
                    'data_source' => $kpiData->data_source,
                ],
                'fiveyearPlans' => $fiveyearPlans,
                'objectives' => $objectives,
                'keyres' => $keyres,
                'kpi' => $kpi,
            ]);

        }

        return Inertia::render('Admin/StrategyUpdateCreate', [
            'strategyUpdate' => [
                'id' => $strategyUpdate->strategic_kpi_update_id,
                'kpi' => $strategyUpdate->kpi_id,
                'achieved_value' => $strategyUpdate->achieved_value,
                'achieved_status' => $strategyUpdate->achieved_status,
                'update_remarks' => $strategyUpdate->update_remarks,
            ],
            'kpiData' => [
                'id' => $kpiData->id,
                'five_year_plan' => $kpiData->five_year_plan,
                'objective_id' => $kpiData->objective_id,
                'keyresult_id' => $kpiData->keyresult_id,
                'kpi' => $kpiData->kpi,
                'kpi_desc' => $kpiData->kpi_desc,
                'weightage' => $kpiData->weightage,
                'baseline' => $kpiData->baseline,
                'baseline_year' => $kpiData->baseline_year,
                'target' => $kpiData->target,
                'target_year' => $kpiData->target_year,
                'data_source' => $kpiData->data_source,
            ],
            'fiveyearPlans' => $fiveyearPlans,
            'objectives' => $objectives,
            'keyres' => $keyres,
            'kpi' => $kpi,
        ]);
    }

    /**
     * Update the specified strategy update.
     */
    public function update(Request $request, StrategyUpdate $strategyUpdate)
    {
        dd($request->all());
        $request->validate([
            'kpi_id' => 'required|exists:tbl_strategy_kpis,id',
            'achieved_value' => 'nullable|string|max:500',
            'achieved_status' => 'required|exists:mst_status,id',
            'update_remarks' => 'nullable|string|max:5000',
            'updated_by' => 'required|exists:users,id',
            'updated_on' => 'required|date',
        ]);

        $strategyUpdate->update($request->all());

        return redirect()->route('strategy-updates.index')->with('success', 'Strategy update updated successfully.');
    }

    public function updateStrategy(Request $request, $id)
    {
        // Find existing strategy update
        $strategyUpdate = StrategyUpdate::where('kpi_id', $id)->first();

        // Fields to update or create
        $data = $request->only([
            'achieved_value',
            'achieved_status',
            'update_remarks'
        ]);

        $data['kpi_id'] = $id;
        $data['updated_by'] = auth()->id();
        $data['updated_on'] = now();

        if (!$strategyUpdate) {
            // Create a new record if none exists
            StrategyUpdate::create($data);
            return redirect()->route('strategy-update.index')
                ->with('success', 'Strategy update created successfully.');
        }

        StrategyUpdateHistory::create([
            'strategic_kpi_update_id' => $strategyUpdate->strategic_kpi_update_id,
            'strategy_kpi_id' => $strategyUpdate->kpi_id,
            'achieved_value' => $strategyUpdate->achieved_value,
            'achieved_status' => $strategyUpdate->achieved_status,
            'update_remarks' => $strategyUpdate->update_remarks,
            'strategy_updated_by' => $strategyUpdate->updated_by,
            'strategy_updated_on' => now(),
            'created_by' => auth()->id(),
            'created_on' => now()
        ]);

        // Update the existing record
        $strategyUpdate->update($data);

        return redirect()->route('strategy-update.index')
            ->with('success', 'Strategy update updated successfully.');
    }


    /**
     * Remove the specified strategy update.
     */
    public function destroy(StrategyUpdate $strategyUpdate)
    {
        $strategyUpdate->delete();

        return redirect()->route('strategy-updates.index')->with('success', 'Strategy update deleted successfully.');
    }


}
