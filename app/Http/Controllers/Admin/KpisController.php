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
use App\Models\MstFinancialYear;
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
    public function create(Request $request)
    {
        $fiveyearPlans = FiveYearPlan::select('five_year_plan_id as id', 'five_year_plan_name')->get();
        $objectives = ObjectiveResource::collection(Objectives::all());
        $keyres = KeyresultResource::collection(Keyresult::all());
        $financialYears = MstFinancialYear::select('fiscal_year_id as id', 'fiscal_year')->get();

        return Inertia::render('Admin/KpiCreate', [
            'objectives' => $objectives,
            'keyres' => $keyres,
            'fiveyearPlans' => $fiveyearPlans,
            'financialYears' => $financialYears,
            'initialObjectives' => [], // Empty array to be populated via API
            'initialKeyResults' => [], // Empty array to be populated via API
            'initialPlanId' => $request->query('plan_id'),
            'initialObjectiveId' => $request->query('objective_id'),
            'initialKeyResultId' => $request->query('key_result_id')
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
            'baseline_year_id' => 'required|exists:mst_fiscal_year,fiscal_year_id',
            'target' => 'nullable|numeric',
            'target_year_id' => 'nullable|exists:mst_fiscal_year,fiscal_year_id',
            'data_source' => 'nullable|string|max:255',
            'measurement_unit' => 'nullable|string|in:Percentage,Number,Working Hour,Working Day,Process,Timeline',
        ]);

        $validatedData['kpi_created_by'] = auth()->id(); // Add the authenticated user ID

        // Populate baseline_year string for backward compatibility
        $baselineFy = MstFinancialYear::find($validatedData['baseline_year_id']);
        $validatedData['baseline_year'] = $baselineFy ? $baselineFy->fiscal_year : null;

        // Populate target_year string for backward compatibility
        if (!empty($validatedData['target_year_id'])) {
            $targetFy = MstFinancialYear::find($validatedData['target_year_id']);
            $validatedData['target_year'] = $targetFy ? $targetFy->fiscal_year : null;
        } else {
            $validatedData['target_year'] = null;
        }

        Kpi::create($validatedData); // Uses mass assignment

        return redirect()->route('create-strategy-plan', ['tab' => 'kpi'])->with('success', 'KPI added successfully!');
    }

    public function edit($id)
    {
        $kpi = Kpi::findOrFail($id);
        $fiveyearPlans = FiveYearPlan::select('five_year_plan_id as id', 'five_year_plan_name')->get();
        $objectives = ObjectiveResource::collection(Objectives::all());
        $keyres = KeyresultResource::collection(Keyresult::all());
        $financialYears = MstFinancialYear::select('fiscal_year_id as id', 'fiscal_year')->get();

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
                'baseline_year_id' => $kpi->baseline_year_id,
                'target' => $kpi->target,
                'target_year' => $kpi->target_year,
                'target_year_id' => $kpi->target_year_id,
                'data_source' => $kpi->data_source,
                'measurement_unit' => $kpi->measurement_unit,
            ],
            'fiveyearPlans' => $fiveyearPlans,
            'objectives' => $objectives,
            'keyres' => $keyres,
            'financialYears' => $financialYears,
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
            'baseline_year_id' => 'required|exists:mst_fiscal_year,fiscal_year_id',
            'target' => 'nullable|string',
            'target_year_id' => 'nullable|exists:mst_fiscal_year,fiscal_year_id',
            'data_source' => 'nullable|string',
            'measurement_unit' => 'nullable|string|in:Percentage,Number,Working Hour,Working Day,Process,Timeline',
        ]);

        $validated['kpi_modified_by'] = auth()->id();
        $validated['kpi_modified_on'] = now();

        // Populate baseline_year string for backward compatibility
        $baselineFy = MstFinancialYear::find($validated['baseline_year_id']);
        $validated['baseline_year'] = $baselineFy ? $baselineFy->fiscal_year : null;

        // Populate target_year string for backward compatibility
        if (!empty($validated['target_year_id'])) {
            $targetFy = MstFinancialYear::find($validated['target_year_id']);
            $validated['target_year'] = $targetFy ? $targetFy->fiscal_year : null;
        } else {
            $validated['target_year'] = null;
        }

        StrategyKpiHistory::create([
            'strategy_kpi_id' => $kpi->id,
            'strategy_key_results_id' => $kpi->keyresult_id,
            'key_performance_indicator' => $kpi->kpi,
            'kpi_description' => $kpi->kpi_desc,
            'kpi_weightage' => $kpi->weightage,
            'base_line_value' => $kpi->baseline,
            'base_line_year' => $kpi->baseline_year,
            'baseline_year_id' => $kpi->baseline_year_id,
            'target_value' => $kpi->target,
            'target_year' => $kpi->target_year,
            'target_year_id' => $kpi->target_year_id,
            'kpi_created_by' => $kpi->kpi_created_by,
            'kpi_created_on' => now(),
            'created_by' => auth()->id(),
            'created_on' => now()
        ]);



        $kpi->update($validated);

        return redirect()->route('create-strategy-plan', ['tab' => 'kpi'])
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
            'baseline_year_id' => $kpi->baseline_year_id,
            'target_value' => $kpi->target,
            'target_year' => $kpi->target_year,
            'target_year_id' => $kpi->target_year_id,
            'kpi_created_by' => $kpi->kpi_created_by,
            'kpi_created_on' => now(),
            'created_by' => auth()->id(),
            'created_on' => now()
        ]);

        $kpi->delete();

        return redirect()->route('create-strategy-plan', ['tab' => 'kpi'])
            ->with('success', 'KPIs deleted successfully.');
    }



}
