<?php

namespace App\Http\Controllers;

use App\Models\FiveYearPlan;
use App\Models\MstDepartment;
use App\Models\MstDivision;
use App\Models\MstFinancialYear;
use App\Models\PerformanceKeyresult;
use App\Models\PerformanceKpi;
use App\Models\PerformanceKpiUpdate;
use App\Models\PerformanceStatusScale;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PerformanceKpiUpdateController extends Controller
{
    public function index(Request $request)
    {
        $user = auth()->user();
        $isPPD = $user->department_id == 1;

        // Eager load all relationships with proper nesting
        $fiveYearPlans = FiveYearPlan::all();
        $userDepartment = $user->department;
    
        $initialFinancialYears = $fiveYearPlans->isNotEmpty()
            ? MstFinancialYear::where('five_year_plan_id', $fiveYearPlans[0]->five_year_plan_id)->get()
            : collect();
    
        $initialKeyResults = $fiveYearPlans->isNotEmpty()
            ? PerformanceKeyresult::with([
                'performanceObjective.fiveYearPlan',
                'performanceObjective.strategyKeyResult',
                'performanceObjective.financialYear',
                'financialYear',
                'performanceKpis' => function($query) {
                    $query->with([
                        'performanceKeyResult.performanceObjective.fiveYearPlan',
                        'performanceKeyResult.performanceObjective.strategyKeyResult',
                        'updates' => function($q) {
                            $q->latest('created_on');
                        }
                    ]);
                }
            ])
            ->whereHas('performanceObjective', function ($q) use ($fiveYearPlans, $isPPD, $user) {
                $q->where('five_year_plan_id', $fiveYearPlans[0]->five_year_plan_id);
                if (!$isPPD) {
                    $q->where(function($sq) use ($user) {
                        $sq->whereJsonContains('responsible_departments', (string) $user->department_id)
                          ->orWhereJsonContains('responsible_departments', (int) $user->department_id)
                          ->orWhere('responsible_departments', 'like', '%"' . $user->department_id . '"%')
                          ->orWhere('department_id', $user->department_id)
                          ->orWhereHas('strategyKeyResult', fn($ssq) => 
                            $ssq->whereJsonContains('responsible_department', (string) $user->department_id)
                               ->orWhereJsonContains('responsible_department', (int) $user->department_id)
                               ->orWhere('responsible_department', 'like', '%"' . $user->department_id . '"%')
                          );
                    });
                }
            })
            ->get()
            : collect();
    
        // Get departments and divisions
        $departmentsQuery = MstDepartment::query();
        if (!$isPPD) {
            $departmentsQuery->where('department_id', $user->department_id);
        }
        $departments = $departmentsQuery->get();

        $divisions = $departments->isNotEmpty()
            ? MstDivision::where('department_id', $departments[0]->department_id)->get()
            : collect();
    
        return Inertia::render('Admin/PerformanceKpis/PlanUpdate', [
            'fiveYearPlans' => $fiveYearPlans,
            'initialFinancialYears' => $initialFinancialYears,
            'initialKeyResults' => $initialKeyResults, 
            'userDepartment' => $userDepartment ? [
                'department_id' => $userDepartment->department_id,
                'department_name' => $userDepartment->department_name
            ] : null,
            'departments' => $departments,
            'divisions' => $divisions,
        ]);
    }
   
   
    public function status(Request $request)
    {
        $user = auth()->user();
        $isPPD = $user->department_id == 1;

        // Eager load all relationships with proper nesting
        $fiveYearPlans = FiveYearPlan::all();
        $userDepartment = $user->department;
    
        $initialFinancialYears = $fiveYearPlans->isNotEmpty()
            ? MstFinancialYear::where('five_year_plan_id', $fiveYearPlans[0]->five_year_plan_id)->get()
            : collect();
    
        $initialKeyResults = $fiveYearPlans->isNotEmpty()
            ? PerformanceKeyresult::with([
                'performanceObjective.fiveYearPlan',
                'performanceObjective.strategyKeyResult',
                'performanceObjective.financialYear',
                'financialYear',
                'performanceKpis' => function($query) {
                    $query->with([
                        'performanceKeyResult.performanceObjective.fiveYearPlan',
                        'performanceKeyResult.performanceObjective.strategyKeyResult',
                        'updates' => function($q) {
                            $q->latest('created_on');
                        }
                    ]);
                }
            ])
            ->whereHas('performanceObjective', function ($q) use ($fiveYearPlans, $isPPD, $user) {
                $q->where('five_year_plan_id', $fiveYearPlans[0]->five_year_plan_id);
                if (!$isPPD) {
                    $q->where(function($sq) use ($user) {
                        $sq->whereJsonContains('responsible_departments', (string) $user->department_id)
                          ->orWhereJsonContains('responsible_departments', (int) $user->department_id)
                          ->orWhere('responsible_departments', 'like', '%"' . $user->department_id . '"%')
                          ->orWhere('department_id', $user->department_id)
                          ->orWhereHas('strategyKeyResult', fn($ssq) => 
                            $ssq->whereJsonContains('responsible_department', (string) $user->department_id)
                               ->orWhereJsonContains('responsible_department', (int) $user->department_id)
                               ->orWhere('responsible_department', 'like', '%"' . $user->department_id . '"%')
                          );
                    });
                }
            })
            ->get()
            : collect();
    
        // Get departments and divisions
        $departmentsQuery = MstDepartment::query();
        if (!$isPPD) {
            $departmentsQuery->where('department_id', $user->department_id);
        }
        $departments = $departmentsQuery->get();

        $divisions = $departments->isNotEmpty()
            ? MstDivision::where('department_id', $departments[0]->department_id)->get()
            : collect();
        $statusScale = PerformanceStatusScale::all();
    
        return Inertia::render('Admin/PerformanceKpis/Status', [
            'fiveYearPlans' => $fiveYearPlans,
            'initialFinancialYears' => $initialFinancialYears,
            'initialKeyResults' => $initialKeyResults,
            'departments' => $departments,
            'divisions' => $divisions,
            'statusScale' => $statusScale,
            'userDepartment' => $userDepartment ? [
                'department_id' => $userDepartment->department_id,
                'department_name' => $userDepartment->department_name
            ] : null,
        ]);
    }
    public function show($kpiId)
    {
        $kpi = PerformanceKpi::with([
            'performanceKeyResult.performanceObjective.fiveYearPlan',
            'performanceKeyResult.performanceObjective.strategyKeyResult',
            'performanceKeyResult.financialYear',
            'updates' => function($query) {
                $query->latest('created_on')->first(); // Change to use created_on
            }
        ])->findOrFail($kpiId);
    
        return Inertia::render('Admin/PerformanceKpis/UpdateForm', [
            'kpi' => $kpi,
            'latestUpdate' => $kpi->updates->first() ?? null
        ]);
    }

    public function update(Request $request, $kpiId)
    {
        $validated = $request->validate([
            'achieved_value' => 'required|string|max:2000',
            'achievement_status' => 'required|integer',
            // 'mov_file' => 'nullable|file|mimes:pdf,doc,docx,xls,xlsx,jpg,png|max:2048',
            'capital_budget_utilized' => 'nullable|numeric',
            'current_budget_utilized' => 'nullable|numeric',
            'remarks' => 'nullable|string|max:2000',
            'achievement_description' => 'nullable|string',
        ]);

        // Handle file upload
        $filePath = null;
        if ($request->hasFile('mov_file')) {
            $filePath = $request->file('mov_file')->store('mov_files');
        }

        // Check if an update already exists for this KPI
        $existingUpdate = PerformanceKpiUpdate::where('performance_kpi_id', $kpiId)
        ->where('created_by', auth()->id())
        ->orderBy('created_on', 'desc')  // Changed from created_at to created_on
        ->first();

        if ($existingUpdate) {
            // Update existing record
            $existingUpdate->update([
                'achieved_value' => $validated['achieved_value'],
                'achievement_status' => $validated['achievement_status'],
                // 'mov_file_path' => $filePath ?? $existingUpdate->mov_file_path,
                'mov_file_path' => $filePath ?? 'NA',
                'capital_budget_utilized' => $validated['capital_budget_utilized'],
                'current_budget_utilized' => $validated['current_budget_utilized'],
                'remarks' => $validated['remarks'],
                'achievement_description' => $validated['achievement_description'] ?? null,
                'modified_by' => auth()->id(),
                'modified_on' => now(),
            ]);

            $message = 'KPI update modified successfully!';
        } else {
            // Create new update record
            PerformanceKpiUpdate::create([
                'performance_kpi_id' => $kpiId,
                'achieved_value' => $validated['achieved_value'],
                'achievement_status' => $validated['achievement_status'],
                'mov_file_path' => $filePath,
                'capital_budget_utilized' => $validated['capital_budget_utilized'],
                'current_budget_utilized' => $validated['current_budget_utilized'],
                'remarks' => $validated['remarks'],
                'achievement_description' => $validated['achievement_description'] ?? null,
                'created_by' => auth()->id(),
                'created_on' => now(),
            ]);
            
            $message = 'KPI update submitted successfully!';
        }
    
        return redirect()->route('performance-update.index')->with('success', $message);
    }
}
