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
use App\Models\StrategyKpiHistory;
use Illuminate\Http\Request;
use Inertia\Inertia;

class KpisController extends Controller
{
    public function index()
    {
        $kpi = KpiResource::collection(Kpi::with('fiveyearplan','objective','keyresult')->get());
        return inertia('Admin/Kpis', ['kpis' => $kpi]);
    }

    // Show the KPI creation form
    public function create()
    {
        $fiveyearPlans = FiveYearPlan::select('five_year_plan_id as id', 'five_year_plan_name')->get();
        $objectives = ObjectiveResource::collection(Objectives::all());
        $keyres = KeyresultResource::collection(Keyresult::all());
        
        return Inertia::render('Admin/KpiCreate', [
            'objectives' => $objectives,
            'keyres' => $keyres,
            'fiveyearPlans' => $fiveyearPlans,
            'initialObjectives' => [], // Empty array to be populated via API
            'initialKeyResults' => []  // Empty array to be populated via API
        ]);
    }


    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'five_year_plan' => 'required|string|max:255',
            'objective_id' => 'required|exists:objectives,id',
            'keyresult_id' => 'required|exists:keyresults,id',
            'kpi' => 'required|string|max:255',
            'kpi_desc' => 'nullable|string|max:500',
            'weightage' => 'required|numeric',
            'baseline' => 'required|numeric',
            'baseline_year' => 'required|integer|digits:4',
            'target' => 'nullable|numeric',
            'target_year' => 'nullable|integer|digits:4',
            'data_source' => 'nullable|string|max:255',
        ]);

        $validatedData['kpi_created_by'] = auth()->id(); // Add the authenticated user ID


        Kpi::create($validatedData); // Uses mass assignment

        return redirect()->route('kpis.index')->with('success', 'KPI added successfully!');
    }

    public function edit($id)
    {
        $kpi = Kpi::findOrFail($id);
        $fiveyearPlans = FiveYearPlan::select('five_year_plan_id as id', 'five_year_plan_name')->get();
        $objectives = ObjectiveResource::collection(Objectives::all());
        $keyres = KeyresultResource::collection(Keyresult::all());

        return Inertia::render('Admin/KpiCreate', [
            'kpi' => [
                'id' => $kpi->id,
                'five_year_plan' => $kpi->five_year_plan, 
                'objective_id' => $kpi->objective_id, 
                'keyresult_id' => $kpi->keyresult_id, 
                'kpi' => $kpi->kpi,
                'kpi_desc' => $kpi->kpi_desc,
                'weightage' => $kpi->weightage,
                'baseline' => $kpi->baseline,
                'baseline_year' => $kpi->baseline_year,
                'target' => $kpi->target,
                'target_year' => $kpi->target_year,
                'data_source' => $kpi->data_source,
            ],
            'fiveyearPlans' => $fiveyearPlans,
            'objectives' => $objectives,
            'keyres' => $keyres,
        ]);

    }

    public function update(Request $request, Kpi $kpi)
    {
        $validated = $request->validate([
            'five_year_plan' => 'required|exists:mst_five_year_plan,five_year_plan_id',
            'objective_id' => 'required|exists:objectives,id',
            'keyresult_id' => 'required|exists:keyresults,id',
            'kpi' => 'required|string',
            'kpi_desc' => 'nullable|string',
            'weightage' => 'nullable|string',
            'baseline' => 'nullable|string',
            'baseline_year' => 'nullable|string',
            'target' => 'nullable|string',
            'target_year' => 'nullable|string',
            'data_source' => 'nullable|string',
        ]);

        $validated['kpi_modified_by'] = auth()->id();
        $validated['kpi_modified_on'] = now();

        StrategyKpiHistory::create([
            'strategy_kpi_id' => $kpi->id,
            'strategy_key_results_id' => $kpi->keyresult_id,
            'key_performance_indicator' => $kpi->kpi,
            'kpi_description' => $kpi->kpi_desc,
            'kpi_weightage' => $kpi->weightage,
            'base_line_value' => $kpi->baseline,
            'base_line_year' => $kpi->baseline_year,
            'target_value' => $kpi->target,
            'target_year' => $kpi->target_year,
            'kpi_created_by' => $kpi->kpi_created_by,
            'kpi_created_on' => now(),
            'created_by' => auth()->id(),
            'created_on' => now()
        ]);



        $kpi->update($validated);

        return redirect()->route('kpis.index')
            ->with('success', 'KPIs updated successfully!');
    }

    public function destroy(Kpi $kpi)
    {
        StrategyKpiHistory::create([
            'strategy_kpi_id' => $kpi->id,
            'strategy_key_results_id' => $kpi->keyresult_id,
            'key_performance_indicator' => $kpi->kpi,
            'kpi_description' => $kpi->kpi_desc,
            'kpi_weightage' => $kpi->weightage,
            'base_line_value' => $kpi->baseline,
            'base_line_year' => $kpi->baseline_year,
            'target_value' => $kpi->target,
            'target_year' => $kpi->target_year,
            'kpi_created_by' => $kpi->kpi_created_by,
            'kpi_created_on' => now(),
            'created_by' => auth()->id(),
            'created_on' => now()
        ]);
        
        $kpi->delete();

        return redirect()->route('kpis.index')
            ->with('success', 'KPIs deleted successfully.');
    }



}
