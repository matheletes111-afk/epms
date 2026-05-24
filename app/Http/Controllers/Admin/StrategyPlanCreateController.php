<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\KeyresultResource;
use App\Http\Resources\KpiResource;
use App\Http\Resources\ObjectiveResource;
use App\Models\FiveYearPlan;
use App\Models\MstFinancialYear;
use App\Models\Keyresult;
use App\Models\Kpi;
use App\Models\Objectives;
use App\Models\StrategyUpdate;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StrategyPlanCreateController extends Controller
{
    public function create(Request $request)
    {
        $fiveYearPlanId = $request->input('fiveyearplan');
        $fiscalYearId = $request->input('fiscal_year');

        $query = FiveYearPlan::with(['objectives' => function($query) use ($fiscalYearId) {
            $query->with(['keyResults' => function($query) use ($fiscalYearId) {
                $query->with(['kpis' => function($query) use ($fiscalYearId) {
                    $query->with('strategyUpdate');
                    if ($fiscalYearId) {
                        // Assuming Kpi has a relationship or column to filter by fiscal year
                        // Based on model it has baseline_year_id and target_year_id
                         $query->where('baseline_year_id', $fiscalYearId)
                               ->orWhere('target_year_id', $fiscalYearId);
                    }
                }]);
            }]);
        }]);

        if ($fiveYearPlanId) {
            $query->where('five_year_plan_id', $fiveYearPlanId);
        }

        $fiveYearPlans = $query->get();
        $allFiveYearPlans = FiveYearPlan::all();

        $fiscalYearQuery = MstFinancialYear::query();
        if ($fiveYearPlanId) {
            $fiscalYearQuery->where('five_year_plan_id', $fiveYearPlanId);
        }
        $allFiscalYears = $fiscalYearQuery->get();

        return inertia('Admin/StrategyUpdateCreate', [
            'fiveYearPlans' => $fiveYearPlans,
            'allFiveYearPlans' => $allFiveYearPlans,
            'allFiscalYears' => $allFiscalYears,
            'selectedFiveYearPlan' => $fiveYearPlanId,
            'selectedFiscalYear' => $fiscalYearId
        ]);
    }
}
