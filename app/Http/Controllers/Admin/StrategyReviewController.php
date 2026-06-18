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
use App\Models\StrategyReview;
use App\Models\StrategyUpdate;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StrategyReviewController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function show($id)
    {
        $strategyUpdate = StrategyReview::where('kpi_id', $id)->first();
        $kpiData = Kpi::findOrFail($id);
        $kpi = KpiResource::collection(Kpi::all());
        $fiveyearPlans = FiveYearPlan::select('five_year_plan_id as id', 'five_year_plan_name')->get();
        $objectives = ObjectiveResource::collection(Objectives::all());
        $keyres = KeyresultResource::collection(Keyresult::all());

        if (!$strategyUpdate) {
            return Inertia::render('Admin/StrategyReviewCreate', [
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

        return Inertia::render('Admin/StrategyReviewCreate', [
            'strategyUpdate' => [
                'id' => $strategyUpdate->strategic_kpi_update_id,
                'kpi' => $strategyUpdate->kpi_id,
                'review_strategy_type' => $strategyUpdate->review_strategy_type,
                'review_quarter' => $strategyUpdate->review_quarter,
                'review_half_year' => $strategyUpdate->review_half_year,
                'review_year' => $strategyUpdate->review_year,
                'review_status' => $strategyUpdate->review_status,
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


    public function updateStrategyReview(Request $request, $id)
    {
        // Validate the request data
        $request->validate([
            'review_strategy_type' => 'required',
            'review_quarter' => 'nullable',
            'review_half_year' => 'nullable',
            'review_status' => 'required',
            'achieved_value' => 'nullable',
            'achieved_status' => 'nullable',
            'update_remarks' => 'nullable',
        ]);

        // Find or create the StrategyReview record
        $strategyReview = StrategyReview::firstOrNew(['kpi_id' => $id]);

        // Update or set StrategyReview fields
        $strategyReview->fill([
            'review_strategy_type' => $request->review_strategy_type,
            'review_quarter' => $request->review_quarter,
            'review_half_year' => $request->review_half_year,
            'review_status' => $request->review_status,
            'updated_by' => auth()->id(),
            'updated_on' => now(),
        ]);

        // Save the StrategyReview record
        $strategyReview->save();

        // Find or create the StrategyUpdate record
        $strategyUpdate = StrategyUpdate::firstOrNew(['kpi_id' => $id]);

        // Update or set StrategyUpdate fields
        $strategyUpdate->fill([
            'achieved_value' => $request->achieved_value,
            'achieved_status' => $request->achieved_status,
            'update_remarks' => $request->update_remarks,
            'updated_by' => auth()->id(),
            'updated_on' => now(),
        ]);

        // Save the StrategyUpdate record
        $strategyUpdate->save();

        // Redirect with success message
        return redirect()->route('create-strategy-plan', ['tab' => 'kpi'])
            ->with('success', 'Strategy review and update completed successfully.');
    }
}
