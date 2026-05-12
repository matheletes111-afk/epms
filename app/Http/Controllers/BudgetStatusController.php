<?php

namespace App\Http\Controllers;

use App\Models\BudgetUpdate;
use App\Models\BudgetUtilization;
use App\Models\MstFinancialYear;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\BudgetStatusExport;

class BudgetStatusController extends Controller
{
    public function index(Request $request)
    {
        $financialYearId = $request->input('financial_year_id');
        
        $financialYears = MstFinancialYear::orderBy('fiscal_year')->get();
        
        // Get budget status data
        $budgetStatus = $this->getBudgetStatusData($financialYearId);

        return Inertia::render('Admin/BudgetStatus/Index', [
            'budgetStatus' => $budgetStatus,
            'financialYears' => $financialYears,
            'selectedFinancialYearId' => $financialYearId
        ]);
    }

    private function getBudgetStatusData($financialYearId = null)
    {
        $query = MstFinancialYear::with(['budgetUpdates.utilizations']);

        if ($financialYearId) {
            $query->where('fiscal_year_id', $financialYearId);
        }

        $financialYears = $query->orderBy('fiscal_year')->get();

        $budgetStatus = [];

        foreach ($financialYears as $fy) {
            $totalCurrentBudget = 0;
            $totalCapitalBudget = 0;
            $totalBudget = 0;
            $totalCurrentUtilized = 0;
            $totalCapitalUtilized = 0;
            $totalUtilized = 0;

            // Calculate totals from budget updates
            foreach ($fy->budgetUpdates as $budget) {
                $totalCurrentBudget += $budget->current_budget;
                $totalCapitalBudget += $budget->capital_budget;
                $totalBudget += $budget->total_budget;

                // Calculate utilized amounts
                foreach ($budget->utilizations as $utilization) {
                    $totalCurrentUtilized += $utilization->current_budget_utilized;
                    $totalCapitalUtilized += $utilization->capital_budget_utilized;
                    $totalUtilized += $utilization->total_budget_utilized;
                }
            }

            $budgetStatus[] = [
                'financial_year' => $fy->fiscal_year,
                'current_budget' => $totalCurrentBudget,
                'capital_budget' => $totalCapitalBudget,
                'total_budget' => $totalBudget,
                'current_utilized' => $totalCurrentUtilized,
                'capital_utilized' => $totalCapitalUtilized,
                'total_utilized' => $totalUtilized,
                'utilization_percentage' => $totalBudget > 0 ? round(($totalUtilized / $totalBudget) * 100, 2) : 0
            ];
        }

        return $budgetStatus;
    }

    public function exportExcel(Request $request)
    {
        $financialYearId = $request->input('financial_year_id');
        $budgetStatus = $this->getBudgetStatusData($financialYearId);

        $fileName = 'budget_status_' . date('Ymd_His') . '.xlsx';

        return Excel::download(new BudgetStatusExport($budgetStatus), $fileName);
    }

    // Alternative method using raw SQL for better performance
    public function getBudgetStatusOptimized($financialYearId = null)
    {
        $query = DB::table('mst_fiscal_year as fy')
            ->select(
                'fy.fiscal_year',
                DB::raw('COALESCE(SUM(bu.current_budget), 0) as total_current_budget'),
                DB::raw('COALESCE(SUM(bu.capital_budget), 0) as total_capital_budget'),
                DB::raw('COALESCE(SUM(bu.total_budget), 0) as total_budget'),
                DB::raw('COALESCE(SUM(but.current_budget_utilized), 0) as total_current_utilized'),
                DB::raw('COALESCE(SUM(but.capital_budget_utilized), 0) as total_capital_utilized'),
                DB::raw('COALESCE(SUM(but.total_budget_utilized), 0) as total_utilized')
            )
            ->leftJoin('budget_updates as bu', 'fy.fiscal_year_id', '=', 'bu.financial_year_id')
            ->leftJoin('budget_utilizations as but', 'bu.budget_update_id', '=', 'but.budget_update_id')
            ->groupBy('fy.fiscal_year_id', 'fy.fiscal_year');

        if ($financialYearId) {
            $query->where('fy.fiscal_year_id', $financialYearId);
        }

        $results = $query->orderBy('fy.fiscal_year')->get();

        return $results->map(function ($item) {
            return [
                'financial_year' => $item->fiscal_year,
                'current_budget' => (float) $item->total_current_budget,
                'capital_budget' => (float) $item->total_capital_budget,
                'total_budget' => (float) $item->total_budget,
                'current_utilized' => (float) $item->total_current_utilized,
                'capital_utilized' => (float) $item->total_capital_utilized,
                'total_utilized' => (float) $item->total_utilized,
                'utilization_percentage' => $item->total_budget > 0 
                    ? round(($item->total_utilized / $item->total_budget) * 100, 2) 
                    : 0
            ];
        });
    }
}