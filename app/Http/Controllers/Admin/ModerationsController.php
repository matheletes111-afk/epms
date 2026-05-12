<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\FiveYearPlan;
use App\Models\HRstrength;
use App\Models\Moderation;
use App\Models\MstDepartment;
use App\Models\MstFinancialYear;
use App\Models\PerformanceKpi;
use App\Models\PerformanceKpiUpdate;
use App\Models\PerformanceStatusScale;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ModerationsController extends Controller
{
    public function index(Request $request)
    {
        $fiscalYears = MstFinancialYear::all();
        $selectedFiscalYear = $request->input('fiscal_year_id');

        $query = HRstrength::with(['department', 'division', 'fiscalyear']);

        if ($selectedFiscalYear) {
            $query->where('fiscal_year_id', $selectedFiscalYear);
        }

        $moderations = $query->get();

        return Inertia::render('Admin/Moderations/Index', [
            'moderations' => $moderations,
            'fiscalYears' => $fiscalYears,
            'selectedFiscalYear' => $selectedFiscalYear
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Moderations/Form', [
            'authUserId' => auth()->id(),
            'departments' => MstDepartment::all(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'department_id' => 'nullable|string',
            'division_id' => 'nullable|string',
            'performance_score' => 'nullable|string',
            'total_employees' => 'nullable|string',
            'no_of_outstanding_employees' => 'nullable|string',
            'no_of_very_good_employees' => 'nullable|string',
            'no_of_good_employees' => 'nullable|string',
            'no_need_improvement_employees' => 'nullable|string',
        ]);

        Moderation::create($validated);

        return redirect()->route('moderations.index')
            ->with('success', 'Moderation record created successfully.');
    }

    public function edit(Moderation $moderation)
    {
        return Inertia::render('Admin/Moderations/Form', [
            'moderation' => $moderation,
            'authUserId' => auth()->id(),
            'departments' => MstDepartment::all(),
        ]);
    }

    public function update(Request $request, Moderation $moderation)
    {
        $validated = $request->validate([
            'department_id' => 'nullable|string',
            'division_id' => 'nullable|string',
            'performance_score' => 'nullable|string',
            'total_employees' => 'nullable|string',
            'no_of_outstanding_employees' => 'nullable|string',
            'no_of_very_good_employees' => 'nullable|string',
            'no_of_good_employees' => 'nullable|string',
            'no_need_improvement_employees' => 'nullable|string',
        ]);

        $moderation->update($validated);

        return redirect()->route('moderations.index')
            ->with('success', 'Moderation record updated successfully.');
    }

    public function destroy(Moderation $moderation)
    {
        $moderation->delete();

        return redirect()->route('moderations.index')
            ->with('success', 'Moderation record deleted successfully.');
    }

    public function getEmployeeByDepartDivsion($departId, $divisionId)
    {
        $total_employees = HRstrength::where('department_id', $departId)->where('division_id', $divisionId)->first();
        return response()->json([
            'total_employees' => $total_employees,
            'status' => 'success'
        ]);
    }
}