<?php

namespace App\Http\Controllers;

use App\Models\BudgetUpdate;
use App\Models\BudgetUtilization;
use App\Models\MstFinancialYear;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BudgetUtilizationController extends Controller
{
    public function create()
    {
        // Get current fiscal year
$currentFiscalYear = MstFinancialYear::whereYear('created_on', date('Y'))->first();        
        // Get budgets for the current fiscal year
        $budgets = BudgetUpdate::with(['department', 'division', 'financialYear', 'utilizations' => function($query) {
            $query->latest('utilization_date');
        }])
        ->when($currentFiscalYear, function($query) use ($currentFiscalYear) {
            return $query->where('financial_year_id', $currentFiscalYear->fiscal_year_id);
        })
        ->get();

        $financialYears = MstFinancialYear::orderBy('fiscal_year')->get();

        return Inertia::render('Admin/BudgetUtilization/Create', [
            'budgets' => $budgets,
            'financialYears' => $financialYears,
            'currentFiscalYearId' => $currentFiscalYear->fiscal_year_id ?? null
        ]);
    }

    public function getBudgetsByFiscalYear(Request $request)
    {
        $financialYearId = $request->input('financial_year_id');
        
        $budgets = BudgetUpdate::with(['department', 'division', 'utilizations' => function($query) {
            $query->latest('utilization_date');
        }])
        ->where('financial_year_id', $financialYearId)
        ->get();

        return response()->json([
            'success' => true,
            'data' => $budgets
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'financial_year_id' => 'required|exists:mst_fiscal_year,fiscal_year_id',
            'utilization_date' => 'required|date',
            'utilizations' => 'required|array',
            'utilizations.*.budget_update_id' => 'required|exists:budget_updates,budget_update_id',
            'utilizations.*.current_budget_utilized' => 'required|numeric|min:0',
            'utilizations.*.capital_budget_utilized' => 'required|numeric|min:0',
            'utilizations.*.remarks' => 'nullable|string'
        ]);

        try {
            DB::beginTransaction();

            $createdUtilizations = [];
            
            foreach ($validated['utilizations'] as $utilizationData) {
                // Check if utilization already exists for this budget update
                $existingUtilization = BudgetUtilization::where('budget_update_id', $utilizationData['budget_update_id'])
                    ->whereDate('utilization_date', $validated['utilization_date'])
                    ->first();

                if ($existingUtilization) {
                    // Update existing utilization
                    $existingUtilization->update([
                        'current_budget_utilized' => $utilizationData['current_budget_utilized'],
                        'capital_budget_utilized' => $utilizationData['capital_budget_utilized'],
                        'remarks' => $utilizationData['remarks'] ?? null,
                        'updated_by' => auth()->id(),
                        'updated_on' => now()
                    ]);
                    $createdUtilizations[] = $existingUtilization;
                } else {
                    // Create new utilization
                    $utilization = BudgetUtilization::create([
                        'budget_update_id' => $utilizationData['budget_update_id'],
                        'current_budget_utilized' => $utilizationData['current_budget_utilized'],
                        'capital_budget_utilized' => $utilizationData['capital_budget_utilized'],
                        'utilization_date' => $validated['utilization_date'],
                        'remarks' => $utilizationData['remarks'] ?? null,
                        'created_by' => auth()->id(),
                        'created_on' => now()
                    ]);
                    $createdUtilizations[] = $utilization;
                }
            }

            DB::commit();

            return redirect()->route('budget.utilization.create')
            ->with('success', 'Budget added successfully!');

        } catch (\Exception $e) {
            DB::rollBack();
            
            return response()->json([
                'success' => false,
                'message' => 'Failed to save budget utilization: ' . $e->getMessage()
            ], 500);
        }
    }

    public function index(Request $request)
    {
        $financialYearId = $request->input('financial_year_id');
        $utilizationDate = $request->input('utilization_date');
        
        $utilizations = BudgetUtilization::with(['budgetUpdate.department', 'budgetUpdate.division', 'budgetUpdate.financialYear'])
            ->when($financialYearId, function($query) use ($financialYearId) {
                return $query->whereHas('budgetUpdate', function($q) use ($financialYearId) {
                    $q->where('financial_year_id', $financialYearId);
                });
            })
            ->when($utilizationDate, function($query) use ($utilizationDate) {
                return $query->whereDate('utilization_date', $utilizationDate);
            })
            ->orderBy('utilization_date', 'desc')
            ->get();

        $financialYears = MstFinancialYear::orderBy('fiscal_year')->get();

        return Inertia::render('Admin/BudgetUtilization/Index', [
            'utilizations' => $utilizations,
            'financialYears' => $financialYears,
            'selectedFinancialYearId' => $financialYearId,
            'selectedUtilizationDate' => $utilizationDate
        ]);
    }
}