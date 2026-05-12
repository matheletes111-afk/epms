<?php

namespace App\Http\Controllers;

use App\Models\BudgetUpdate;
use App\Models\BudgetUtilization;
use App\Models\MstDepartment;
use App\Models\MstDivision;
use App\Models\MstFinancialYear;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\DepartmentBudgetUtilizationExport;

class DepartmentBudgetUtilizationController extends Controller
{
    public function index(Request $request)
    {
        $financialYearId = $request->input('financial_year_id');
        $departmentId = $request->input('department_id');
        
        $financialYears = MstFinancialYear::orderBy('fiscal_year')->get();
        $departments = MstDepartment::orderBy('department_name')->get();
        // Get department budget utilization data
        $utilizationData = $this->getDepartmentBudgetUtilization($financialYearId, $departmentId);
        return Inertia::render('Admin/BudgetUtilization/DepartmentIndex', [
            'utilizationData' => $utilizationData,
            'financialYears' => $financialYears,
            'departments' => $departments,
            'selectedFinancialYearId' => $financialYearId,
            'selectedDepartmentId' => $departmentId
        ]);
    }

     private function getDepartmentBudgetUtilization($financialYearId = null, $departmentId = null)
    {
        $query = DB::table('mst_departments as d')
            ->select(
                'd.department_id',
                'd.department_name',
                'dv.division_id',
                'dv.division_name',
                DB::raw('COALESCE(SUM(bu.current_budget), 0) as total_current_budget'),
                DB::raw('COALESCE(SUM(bu.capital_budget), 0) as total_capital_budget'),
                DB::raw('COALESCE(SUM(bu.total_budget), 0) as total_budget'),
                DB::raw('COALESCE(SUM(but.current_budget_utilized), 0) as total_current_utilized'),
                DB::raw('COALESCE(SUM(but.capital_budget_utilized), 0) as total_capital_utilized'),
                DB::raw('COALESCE(SUM(but.total_budget_utilized), 0) as total_utilized'),
                DB::raw('CASE 
                    WHEN COALESCE(SUM(bu.total_budget), 0) > 0 
                    THEN ROUND((COALESCE(SUM(but.total_budget_utilized), 0) * 100.0 / COALESCE(SUM(bu.total_budget), 0)), 2)
                    ELSE 0 
                END as utilization_percentage')
            )
            ->leftJoin('mst_divisions as dv', 'd.department_id', '=', 'dv.department_id')
            ->leftJoin('budget_updates as bu', function($join) {
                $join->on('bu.department_id', '=', 'd.department_id')
                     ->on(function($query) {
                        $query->where('bu.division_id', '=', DB::raw('dv.division_id'))
                              ->orWhereNull('bu.division_id');
                     });
            })
            ->leftJoin('budget_utilizations as but', 'bu.budget_update_id', '=', 'but.budget_update_id')
            ->groupBy('d.department_id', 'd.department_name', 'dv.division_id', 'dv.division_name')
            ->orderBy('d.department_name')
            ->orderBy('dv.division_name');

        if ($financialYearId) {
            $query->where('bu.financial_year_id', $financialYearId);
        }

        if ($departmentId) {
            $query->where('d.department_id', $departmentId);
        }

        $results = $query->get();

        $utilizationData = [];
        $slNo = 1;

        foreach ($results as $item) {
            $utilizationData[] = [
                'sl_no' => $slNo++,
                'department_id' => $item->department_id,
                'department_name' => $item->department_name,
                'division_id' => $item->division_id,
                'division_name' => $item->division_name,
                'current_budget' => (float) $item->total_current_budget,
                'capital_budget' => (float) $item->total_capital_budget,
                'total_budget' => (float) $item->total_budget,
                'current_utilized' => (float) $item->total_current_utilized,
                'capital_utilized' => (float) $item->total_capital_utilized,
                'total_utilized' => (float) $item->total_utilized,
                'utilization_percentage' => (float) $item->utilization_percentage
            ];
        }

        return $utilizationData;
    }

    public function exportExcel(Request $request)
    {
        $financialYearId = $request->input('financial_year_id');
        $departmentId = $request->input('department_id');
        
        $utilizationData = $this->getDepartmentBudgetUtilization($financialYearId, $departmentId);

        $fileName = 'department_budget_utilization_' . date('Ymd_His') . '.xlsx';

        return Excel::download(new DepartmentBudgetUtilizationExport($utilizationData), $fileName);
    }
}