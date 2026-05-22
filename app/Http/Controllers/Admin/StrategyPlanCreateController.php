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
use Illuminate\Http\Request;
use Inertia\Inertia;

class StrategyPlanCreateController extends Controller
{
    public function create(Request $request)
    {
       $fiveYearPlanId = $request->input('fiveyearplan');
        $query = FiveYearPlan::with('objectives.keyResults.kpis.strategyUpdate');

        if ($fiveYearPlanId) {

            $query->where('five_year_plan_id', $fiveYearPlanId);
        }

        $fiveYearPlans = $query->get();

        return inertia('Admin/StrategyUpdateCreate', ['fiveYearPlans' => $fiveYearPlans]);
    }
}
