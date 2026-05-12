<?php

namespace App\Http\Controllers;

use App\Models\BudgetUpdate;
use App\Models\MstDepartment;
use App\Models\MstDivision;
use App\Models\MstFinancialYear; // This model needs to be updated
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BudgetController extends Controller
{
    public function create()
    {
        // Get all departments, divisions, and financial years
        $departments = MstDepartment::orderBy('department_name')->get();
        $divisions = MstDivision::orderBy('division_name')->get();
        $financialYears = MstFinancialYear::orderBy('fiscal_year')->get(); // Changed to fiscal_year

        // Get current fiscal year
        $currentFiscalYear = MstFinancialYear::whereYear('created_on', date('Y'))->first();

        return Inertia::render('Admin/Budget/Create', [
            'departments' => $departments,
            'divisions' => $divisions,
            'financialYears' => $financialYears,
            'currentFiscalYearId' => $currentFiscalYear->fiscal_year_id ?? null // Changed to fiscal_year_id
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'budgets' => 'required|array',
            'budgets.*.department_id' => 'required|exists:mst_departments,department_id',
            'budgets.*.division_id' => 'nullable|exists:mst_divisions,division_id',
            'budgets.*.financial_year_id' => 'required|exists:mst_fiscal_year,fiscal_year_id', // Changed table name
            'budgets.*.current_budget' => 'required|numeric|min:0',
            'budgets.*.capital_budget' => 'required|numeric|min:0',
            'budgets.*.remarks' => 'nullable|string'
        ]);

        try {
            DB::beginTransaction();

            $createdBudgets = [];

            foreach ($validated['budgets'] as $budgetData) {
                // Check if budget already exists for this combination
                $existingBudget = BudgetUpdate::where('department_id', $budgetData['department_id'])
                    ->where('division_id', $budgetData['division_id'])
                    ->where('financial_year_id', $budgetData['financial_year_id'])
                    ->first();

                if ($existingBudget) {
                    // Update existing budget
                    $existingBudget->update([
                        'current_budget' => $budgetData['current_budget'],
                        'capital_budget' => $budgetData['capital_budget'],
                        'remarks' => $budgetData['remarks'] ?? null,
                        'updated_by' => auth()->id(),
                        'updated_on' => now()
                    ]);
                    $createdBudgets[] = $existingBudget;
                } else {
                    // Create new budget
                    $budget = BudgetUpdate::create([
                        'department_id' => $budgetData['department_id'],
                        'division_id' => $budgetData['division_id'],
                        'financial_year_id' => $budgetData['financial_year_id'],
                        'current_budget' => $budgetData['current_budget'],
                        'capital_budget' => $budgetData['capital_budget'],
                        'remarks' => $budgetData['remarks'] ?? null,
                        'created_by' => auth()->id(),
                        'created_on' => now()
                    ]);
                    $createdBudgets[] = $budget;
                }
            }

            DB::commit();

            return redirect()->route('budget.create')
            ->with('success', 'Budget added successfully!');

        } catch (\Exception $e) {
            DB::rollBack();

            return response()->json([
                'success' => false,
                'message' => 'Failed to save budget: ' . $e->getMessage()
            ], 500);
        }
    }


    public function index(Request $request)
    {
        $financialYearId = $request->input('financial_year_id');

        $budgets = BudgetUpdate::with(['department', 'division', 'financialYear'])
            ->when($financialYearId, function ($query, $financialYearId) {
                return $query->where('financial_year_id', $financialYearId);
            })
            ->orderBy('department_id')
            ->orderBy('division_id')
            ->get();

        $financialYears = MstFinancialYear::orderBy('fiscal_year')->get();

        return Inertia::render('Admin/Budget/Index', [
            'budgets' => $budgets,
            'financialYears' => $financialYears,
            'selectedFinancialYearId' => $financialYearId
        ]);
    }

    public function getDepartmentBudgets(Request $request)
    {
        $financialYearId = $request->input('financial_year_id');

        $budgets = BudgetUpdate::with(['department', 'division'])
            ->where('financial_year_id', $financialYearId)
            ->orderBy('department_id')
            ->orderBy('division_id')
            ->get()
            ->groupBy('department.department_name');

        return response()->json([
            'success' => true,
            'data' => $budgets
        ]);
    }

    public function destroy($id)
    {
        try {
            $budget = BudgetUpdate::findOrFail($id);
            $budget->delete();

            return response()->json([
                'success' => true,
                'message' => 'Budget deleted successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete budget: ' . $e->getMessage()
            ], 500);
        }
    }
}