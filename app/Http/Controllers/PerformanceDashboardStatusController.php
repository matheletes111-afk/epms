<?php

namespace App\Http\Controllers;

use App\Models\PerformanceObjective;
use App\Models\PerformanceKeyresult;
use App\Models\PerformanceKpi;
use App\Models\PerformanceKpiUpdate;
use Inertia\Inertia;

class PerformanceDashboardStatusController extends Controller
{
    public function agencyPerformanceStatus()
    {
        // Get all performance objectives with their key results and KPIs
        $objectives = PerformanceObjective::with([
            'performanceKeyResults.performanceKpis.updates',
            'department',
            'division',
            'financialYear'
        ])->get();
        
        // Initialize counters
        $objectiveStatusCount = [
            'achieved' => 0,
            'on_track' => 0,
            'at_risk' => 0
        ];
        
        $keyResultStatusCount = [
            'achieved' => 0,
            'on_track' => 0,
            'at_risk' => 0
        ];
        
        $kpiStatusCount = [
            'achieved' => 0,
            'on_track' => 0,
            'at_risk' => 0,
            'not_achieved' => 0
        ];
        
        // Process each objective
        foreach ($objectives as $objective) {
            $objectiveStatus = $this->calculatePerformanceObjectiveStatus($objective);
            $objectiveStatusCount[$objectiveStatus]++;
            
            // Process each key result
            foreach ($objective->performanceKeyResults as $keyResult) {
                $keyResultStatus = $this->calculatePerformanceKeyResultStatus($keyResult);
                $keyResultStatusCount[$keyResultStatus]++;
                
                // Process each KPI
                foreach ($keyResult->performanceKpis as $kpi) {
                    $kpiStatus = $this->calculatePerformanceKpiStatus($kpi);
                    $kpiStatusCount[$kpiStatus]++;
                }
            }
        }
        
        return Inertia::render('Admin/Dashboard/AgencyPerformance', [
            'type' => 'performance',
            'objectiveStatusCount' => $objectiveStatusCount,
            'keyResultStatusCount' => $keyResultStatusCount,
            'kpiStatusCount' => $kpiStatusCount,
        ]);
    }
    
    /**
     * Calculate the status of a performance objective based on its key results
     */
    private function calculatePerformanceObjectiveStatus($objective)
    {
        $totalKeyResults = count($objective->performanceKeyResults);
        
        if ($totalKeyResults === 0) {
            return 'at_risk';
        }
        
        $achievedKeyResults = 0;
        
        foreach ($objective->performanceKeyResults as $keyResult) {
            $status = $this->calculatePerformanceKeyResultStatus($keyResult);
            if ($status === 'achieved') {
                $achievedKeyResults++;
            }
        }
        
        $achievementRate = $achievedKeyResults / $totalKeyResults;
        
        return $this->determineStatus($achievementRate);
    }
    
    /**
     * Calculate the status of a performance key result based on its KPIs
     */
    private function calculatePerformanceKeyResultStatus($keyResult)
    {
        $totalKpis = count($keyResult->performanceKpis);
        
        if ($totalKpis === 0) {
            return 'at_risk';
        }
        
        $achievedKpis = 0;
        
        foreach ($keyResult->performanceKpis as $kpi) {
            $status = $this->calculatePerformanceKpiStatus($kpi);
            if ($status === 'achieved') {
                $achievedKpis++;
            }
        }
        
        $achievementRate = $achievedKpis / $totalKpis;
        
        return $this->determineStatus($achievementRate);
    }
    
    /**
     * Calculate the status of a performance KPI based on its latest update
     */
    private function calculatePerformanceKpiStatus($kpi)
    {
        // Get the latest update for this KPI
        $latestUpdate = $kpi->updates()
            ->latest('created_on')
            ->first();
        
        if (!$latestUpdate) {
            return 'not_achieved';
        }
        
        // Check if target value is achieved
        if ($kpi->target_value == 0) {
            return 'not_achieved';
        }
        
        // Calculate achievement percentage
        $achievementPercentage = ($latestUpdate->achieved_value / $kpi->target_value) * 100;
        
        if ($achievementPercentage >= 100) {
            return 'achieved';
        } elseif ($achievementPercentage >= 80) {
            return 'on_track';
        } elseif ($achievementPercentage >= 50) {
            return 'at_risk';
        } else {
            return 'not_achieved';
        }
    }
    
    /**
     * Determine status based on achievement rate
     */
    private function determineStatus(float $achievementRate): string
    {
        if ($achievementRate == 1.0) {
            return 'achieved';
        } elseif ($achievementRate >= 0.5) {
            return 'on_track';
        } else {
            return 'at_risk';
        }
    }
    
    /**
     * Alternative method that returns detailed statistics for each level
     */
    public function detailedPerformanceStatus()
    {
        $objectives = PerformanceObjective::with([
            'performanceKeyResults.performanceKpis.updates',
            'department',
            'division'
        ])->get();
        
        $detailedStats = [
            'objectives' => [],
            'keyResults' => [],
            'kpis' => []
        ];
        
        foreach ($objectives as $objective) {
            $objectiveStats = $this->calculatePerformanceObjectiveDetailedStatus($objective);
            $detailedStats['objectives'][] = $objectiveStats;
            
            foreach ($objective->performanceKeyResults as $keyResult) {
                $keyResultStats = $this->calculatePerformanceKeyResultDetailedStatus($keyResult);
                $detailedStats['keyResults'][] = $keyResultStats;
                
                foreach ($keyResult->performanceKpis as $kpi) {
                    $kpiStats = $this->calculatePerformanceKpiDetailedStatus($kpi);
                    $detailedStats['kpis'][] = $kpiStats;
                }
            }
        }
        
        // Calculate summary counts
        $summary = [
            'objectiveStatusCount' => [
                'achieved' => 0,
                'on_track' => 0,
                'at_risk' => 0
            ],
            'keyResultStatusCount' => [
                'achieved' => 0,
                'on_track' => 0,
                'at_risk' => 0
            ],
            'kpiStatusCount' => [
                'achieved' => 0,
                'on_track' => 0,
                'at_risk' => 0,
                'not_achieved' => 0
            ]
        ];
        
        foreach ($detailedStats['objectives'] as $objective) {
            $summary['objectiveStatusCount'][$objective['status']]++;
        }
        
        foreach ($detailedStats['keyResults'] as $keyResult) {
            $summary['keyResultStatusCount'][$keyResult['status']]++;
        }
        
        foreach ($detailedStats['kpis'] as $kpi) {
            $summary['kpiStatusCount'][$kpi['status']]++;
        }
        
        return Inertia::render('Admin/Dashboard/DetailedPerformance', [
            'type' => 'performance',
            'detailedStats' => $detailedStats,
            'summary' => $summary
        ]);
    }
    
    /**
     * Calculate detailed status for a performance objective
     */
    private function calculatePerformanceObjectiveDetailedStatus($objective)
    {
        $totalKeyResults = count($objective->performanceKeyResults);
        $achievedKeyResults = 0;
        
        foreach ($objective->performanceKeyResults as $keyResult) {
            $status = $this->calculatePerformanceKeyResultStatus($keyResult);
            if ($status === 'achieved') {
                $achievedKeyResults++;
            }
        }
        
        $achievementRate = $totalKeyResults > 0 ? $achievedKeyResults / $totalKeyResults : 0;
        $status = $this->determineStatus($achievementRate);
        
        return [
            'id' => $objective->performance_objective_id,
            'name' => $objective->objective_description,
            'department' => $objective->department->department_name ?? 'N/A',
            'division' => $objective->division->division_name ?? 'N/A',
            'total_components' => $totalKeyResults,
            'achieved_components' => $achievedKeyResults,
            'achievement_rate' => $achievementRate,
            'status' => $status
        ];
    }
    
    /**
     * Calculate detailed status for a performance key result
     */
    private function calculatePerformanceKeyResultDetailedStatus($keyResult)
    {
        $totalKpis = count($keyResult->performanceKpis);
        $achievedKpis = 0;
        
        foreach ($keyResult->performanceKpis as $kpi) {
            $status = $this->calculatePerformanceKpiStatus($kpi);
            if ($status === 'achieved') {
                $achievedKpis++;
            }
        }
        
        $achievementRate = $totalKpis > 0 ? $achievedKpis / $totalKpis : 0;
        $status = $this->determineStatus($achievementRate);
        
        return [
            'id' => $keyResult->performance_key_results_id,
            'name' => $keyResult->key_result,
            'objective_id' => $keyResult->performance_objectives_id,
            'total_components' => $totalKpis,
            'achieved_components' => $achievedKpis,
            'achievement_rate' => $achievementRate,
            'status' => $status
        ];
    }
    
    /**
     * Calculate detailed status for a performance KPI
     */
    private function calculatePerformanceKpiDetailedStatus($kpi)
    {
        $latestUpdate = $kpi->updates()
            ->latest('created_on')
            ->first();
        
        $status = 'not_achieved';
        $achievedValue = null;
        $updateDate = null;
        $achievementPercentage = 0;
        
        if ($latestUpdate) {
            $achievedValue = $latestUpdate->achieved_value;
            $updateDate = $latestUpdate->created_on;
            
            if ($kpi->target_value > 0) {
                $achievementPercentage = ($achievedValue / $kpi->target_value) * 100;
                
                if ($achievementPercentage >= 100) {
                    $status = 'achieved';
                } elseif ($achievementPercentage >= 80) {
                    $status = 'on_track';
                } elseif ($achievementPercentage >= 50) {
                    $status = 'at_risk';
                } else {
                    $status = 'not_achieved';
                }
            }
        }
        
        return [
            'id' => $kpi->performance_kpis_id,
            'name' => $kpi->key_performance_indicator,
            'key_result_id' => $kpi->performance_key_results_id,
            'target' => $kpi->target_value,
            'achieved_value' => $achievedValue,
            'achievement_percentage' => $achievementPercentage,
            'update_date' => $updateDate,
            'status' => $status
        ];
    }
}