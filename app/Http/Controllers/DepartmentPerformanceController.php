<?php

namespace App\Http\Controllers;

use App\Models\MstDepartment;
use App\Models\MstDivision;
use App\Models\PerformanceKpiUpdate;
use App\Models\PerformanceKpi;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class DepartmentPerformanceController extends Controller
{
    public function departmentPerformanceStatusOptimized()
    {
        $performanceData = DB::table('performance_kpi_updates as pku')
            ->select(
                'd.department_id',
                'd.department_name',
                'dv.division_id',
                'dv.division_name',
                DB::raw('COUNT(DISTINCT kpi.performance_kpis_id) as total_kpis'),
                DB::raw('SUM(CASE WHEN pku.achieved_value >= kpi.target_value AND kpi.target_value > 0 THEN 1 ELSE 0 END) as achieved_kpis'),
                DB::raw('CASE 
                    WHEN COUNT(DISTINCT kpi.performance_kpis_id) > 0 
                    THEN ROUND((SUM(CASE WHEN pku.achieved_value >= kpi.target_value AND kpi.target_value > 0 THEN 1 ELSE 0 END) * 100.0 / COUNT(DISTINCT kpi.performance_kpis_id)), 2)
                    ELSE 0 
                END as implementation_status')
            )
            ->join('tbl_performance_kpis as kpi', 'pku.performance_kpi_id', '=', 'kpi.performance_kpis_id')
            ->join('tbl_performance_key_results as kr', 'kpi.performance_key_results_id', '=', 'kr.performance_key_results_id')
            ->join('tbl_performance_objectives as po', 'kr.performance_objectives_id', '=', 'po.performance_objective_id')
            ->leftJoin('mst_departments as d', 'po.department_id', '=', 'd.department_id')
            ->leftJoin('mst_divisions as dv', 'po.division_id', '=', 'dv.division_id')
            ->whereNotNull('d.department_id')
            ->groupBy('d.department_id', 'd.department_name', 'dv.division_id', 'dv.division_name')
            ->orderBy('d.department_name')
            ->orderBy('dv.division_name')
            ->get();

        // Group by department and prepare data for display
        $groupedData = [];
        $slNo = 1;
        $departmentAverages = [];

        foreach ($performanceData->groupBy('department_id') as $departmentId => $divisions) {
            $department = $divisions->first();
            
            // Calculate department totals - use DISTINCT KPIs, not updates
            $deptTotalKpis = $divisions->sum('total_kpis');
            $deptAchievedKpis = $divisions->sum('achieved_kpis');
            $deptPercentage = $deptTotalKpis > 0 ? round(($deptAchievedKpis / $deptTotalKpis) * 100, 2) : 0;
            
            // Store for average calculation
            $departmentAverages[] = $deptPercentage;

            // Add department row
            $groupedData[] = [
                'sl_no' => $slNo++,
                'name' => $department->department_name,
                'type' => 'department',
                'implementation_status' => $deptPercentage,
                'status_class' => $this->getStatusClass($deptPercentage),
                'total_kpis' => $deptTotalKpis,
                'achieved_kpis' => $deptAchievedKpis,
                'department_id' => $department->department_id
            ];

            // Add division rows
            foreach ($divisions as $division) {
                $groupedData[] = [
                    'sl_no' => '',
                    'name' => '→ ' . $division->division_name,
                    'type' => 'division',
                    'implementation_status' => $division->implementation_status,
                    'status_class' => $this->getStatusClass($division->implementation_status),
                    'total_kpis' => $division->total_kpis,
                    'achieved_kpis' => $division->achieved_kpis,
                    'department_id' => $department->department_id,
                    'division_id' => $division->division_id
                ];
            }
        }

        // Calculate proper average - only from departments, not divisions
        $averageImplementation = count($departmentAverages) > 0 
            ? round(array_sum($departmentAverages) / count($departmentAverages), 2)
            : 0;

        return Inertia::render('Admin/Dashboard/DepartmentPerformance', [
            'performanceData' => $groupedData,
            'totalDepartments' => count($performanceData->groupBy('department_id')),
            'totalDivisions' => $performanceData->groupBy('division_id')->count(),
            'averageImplementation' => $averageImplementation
        ]);
    }

    /**
     * Alternative method using Eloquent for better accuracy
     */
    public function departmentPerformanceStatusAccurate()
    {
        // Get all departments that have performance objectives
        $departments = MstDepartment::whereHas('performanceObjectives')->get();
        
        $performanceData = [];
        $departmentAverages = [];
        $slNo = 1;

        foreach ($departments as $department) {
            // Calculate department status
            $deptStatus = $this->calculateDepartmentStatusAccurate($department);
            $deptPercentage = $deptStatus['percentage'];
            
            $departmentAverages[] = $deptPercentage;

            // Add department row
            $performanceData[] = [
                'sl_no' => $slNo++,
                'name' => $department->department_name,
                'type' => 'department',
                'implementation_status' => $deptPercentage,
                'status_class' => $this->getStatusClass($deptPercentage),
                'total_kpis' => $deptStatus['total_kpis'],
                'achieved_kpis' => $deptStatus['achieved_kpis'],
                'department_id' => $department->department_id
            ];

            // Get divisions for this department
            $divisions = MstDivision::whereHas('performanceObjectives', function($query) use ($department) {
                $query->where('department_id', $department->department_id);
            })->get();

            foreach ($divisions as $division) {
                $divStatus = $this->calculateDivisionStatusAccurate($division);
                
                $performanceData[] = [
                    'sl_no' => '',
                    'name' => '→ ' . $division->division_name,
                    'type' => 'division',
                    'implementation_status' => $divStatus['percentage'],
                    'status_class' => $this->getStatusClass($divStatus['percentage']),
                    'total_kpis' => $divStatus['total_kpis'],
                    'achieved_kpis' => $divStatus['achieved_kpis'],
                    'department_id' => $department->department_id,
                    'division_id' => $division->division_id
                ];
            }
        }

        $averageImplementation = count($departmentAverages) > 0 
            ? round(array_sum($departmentAverages) / count($departmentAverages), 2)
            : 0;

        return Inertia::render('Admin/Dashboard/DepartmentPerformance', [
            'performanceData' => $performanceData,
            'totalDepartments' => $departments->count(),
            'totalDivisions' => MstDivision::whereHas('performanceObjectives')->count(),
            'averageImplementation' => $averageImplementation
        ]);
    }

    private function calculateDepartmentStatusAccurate($department)
    {
        $totalKpis = 0;
        $achievedKpis = 0;

        // Get all KPIs for this department through objectives
        $kpis = PerformanceKpi::whereHas('performanceKeyResult.performanceObjective', function($query) use ($department) {
            $query->where('department_id', $department->department_id);
        })->with(['updates' => function($query) {
            $query->latest('created_on');
        }])->get();

        foreach ($kpis as $kpi) {
            $totalKpis++;
            $latestUpdate = $kpi->updates->first();
            
            if ($latestUpdate && $kpi->target_value > 0 && $latestUpdate->achieved_value >= $kpi->target_value) {
                $achievedKpis++;
            }
        }

        $percentage = $totalKpis > 0 ? round(($achievedKpis / $totalKpis) * 100, 2) : 0;

        return [
            'percentage' => $percentage,
            'total_kpis' => $totalKpis,
            'achieved_kpis' => $achievedKpis
        ];
    }

    private function calculateDivisionStatusAccurate($division)
    {
        $totalKpis = 0;
        $achievedKpis = 0;

        // Get all KPIs for this division through objectives
        $kpis = PerformanceKpi::whereHas('performanceKeyResult.performanceObjective', function($query) use ($division) {
            $query->where('division_id', $division->division_id);
        })->with(['updates' => function($query) {
            $query->latest('created_on');
        }])->get();

        foreach ($kpis as $kpi) {
            $totalKpis++;
            $latestUpdate = $kpi->updates->first();
            
            if ($latestUpdate && $kpi->target_value > 0 && $latestUpdate->achieved_value >= $kpi->target_value) {
                $achievedKpis++;
            }
        }

        $percentage = $totalKpis > 0 ? round(($achievedKpis / $totalKpis) * 100, 2) : 0;

        return [
            'percentage' => $percentage,
            'total_kpis' => $totalKpis,
            'achieved_kpis' => $achievedKpis
        ];
    }

    /**
     * Get CSS class based on implementation percentage
     */
    private function getStatusClass($percentage)
    {
        if ($percentage >= 80) return 'text-green-600 font-bold';
        if ($percentage >= 60) return 'text-yellow-600 font-bold';
        if ($percentage >= 40) return 'text-orange-600 font-bold';
        return 'text-red-600 font-bold';
    }
}