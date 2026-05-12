<?php

namespace App\Http\Controllers;

use App\Models\Assessment;
use App\Models\CorruptionIndexScore;
use App\Models\MstFinancialYear;
use App\Models\NationalIntegrityAssessment;
use App\Models\Objectives;
use App\Models\Keyresult;
use App\Models\Kpi;
use App\Models\PerformanceObjective;
use App\Models\StrategyUpdate;
use Illuminate\Http\Request;
use Inertia\Inertia;
use DB;

class DashboardController extends Controller
{
    public function agencyPerformanceStatus()
    {
        // Get all objectives with their key results and KPIs
        $objectives = Objectives::with(['keyResults.kpis.strategyUpdate'])->get();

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
            'not_achieved' => 0 // Added this line to fix the error
        ];

        // Process each objective
        foreach ($objectives as $objective) {
            $objectiveStatus = $this->calculateObjectiveStatus($objective);
            $objectiveStatusCount[$objectiveStatus]++;

            // Process each key result
            foreach ($objective->keyResults as $keyResult) {
                $keyResultStatus = $this->calculateKeyResultStatus($keyResult);
                $keyResultStatusCount[$keyResultStatus]++;

                // Process each KPI
                foreach ($keyResult->kpis as $kpi) {
                    $kpiStatus = $this->calculateKpiStatus($kpi);
                    $kpiStatusCount[$kpiStatus]++;
                }
            }
        }

        return Inertia::render('Admin/Dashboard/AgencyPerformance', [
            'objectiveStatusCount' => $objectiveStatusCount,
            'keyResultStatusCount' => $keyResultStatusCount,
            'kpiStatusCount' => $kpiStatusCount,
        ]);
    }

    public function performanceChart(Request $request, $fiscal_year = null)
    {
        // Get the selected fiscal year
        $selectedFiscalYear = MstFinancialYear::where('fiscal_year', $request->input('fiscal_year') ?? '2024-2025')->first();

        if (!$selectedFiscalYear) {
            return response()->json(['error' => 'Fiscal year not found'], 404);
        }

        $fiscalYearId = $selectedFiscalYear->fiscal_year_id;

        // Get objectives with status counts for the selected fiscal year
        $objectives = PerformanceObjective::with([
            'performanceKeyResults' => function ($query) use ($fiscalYearId) {
                $query->where('fiscal_year_id', $fiscalYearId)
                    ->with([
                        'performanceKpis.updates' => function ($subQuery) {
                            $subQuery->orderBy('created_on', 'desc');
                        }
                    ]);
            }
        ])
            ->whereHas('performanceKeyResults', function ($query) use ($fiscalYearId) {
                $query->where('fiscal_year_id', $fiscalYearId);
            })
            ->get();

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
            'not_achieved' => 0
        ];

        // Process each objective
        foreach ($objectives as $objective) {
            // Filter key results to only include those for the selected fiscal year
            $filteredKeyResults = $objective->performanceKeyResults->filter(function ($keyResult) use ($fiscalYearId) {
                return $keyResult->fiscal_year_id == $fiscalYearId;
            });

            $objectiveStatus = $this->calculatePerformanceObjectiveStatus($objective, $filteredKeyResults);
            $objectiveStatusCount[$objectiveStatus]++;

            // Process each key result for the selected fiscal year
            foreach ($filteredKeyResults as $keyResult) {
                $keyResultStatus = $this->calculatePerformanceKeyResultStatus($keyResult);
                $keyResultStatusCount[$keyResultStatus]++;

                // Process each KPI
                foreach ($keyResult->performanceKpis as $kpi) {
                    $kpiStatus = $this->calculatePerformanceKpiStatus($kpi);
                    $kpiStatusCount[$kpiStatus === 'achieved' ? 'achieved' : 'not_achieved']++;
                }
            }
        }

        // Department performance data for the selected fiscal year
        $departmentPerformance = DB::table('performance_kpi_updates as pku')
            ->select(
                'd.department_name as name',
                DB::raw('CASE 
                WHEN COUNT(DISTINCT kpi.performance_kpis_id) > 0 
                THEN ROUND((SUM(CASE WHEN pku.achieved_value >= kpi.target_value AND kpi.target_value > 0 THEN 1 ELSE 0 END) * 100.0 / COUNT(DISTINCT kpi.performance_kpis_id)), 2)
                ELSE 0 
            END as value')
            )
            ->join('tbl_performance_kpis as kpi', 'pku.performance_kpi_id', '=', 'kpi.performance_kpis_id')
            ->join('tbl_performance_key_results as kr', 'kpi.performance_key_results_id', '=', 'kr.performance_key_results_id')
            ->join('tbl_performance_objectives as po', 'kr.performance_objectives_id', '=', 'po.performance_objective_id')
            ->leftJoin('mst_departments as d', 'po.department_id', '=', 'd.department_id')
            ->where('kr.fiscal_year_id', $fiscalYearId) // Use fiscal_year_id instead of date range
            ->whereNotNull('d.department_id')
            ->groupBy('d.department_id', 'd.department_name')
            ->orderBy('d.department_name')
            ->get()
            ->toArray();

        // Budget data
        $budgetData = DB::table('budget_updates as bu')
            ->select(
                'fy.fiscal_year as year',
                DB::raw('SUM(bu.capital_budget) as capitalAllocated'),
                DB::raw('SUM(bu.current_budget) as currentAllocated'),
                DB::raw('COALESCE(SUM(bu2.capital_budget_utilized), 0) as capitalUtilized'),
                DB::raw('COALESCE(SUM(bu2.current_budget_utilized), 0) as currentUtilized'),
                DB::raw('CASE 
                WHEN SUM(bu.capital_budget + bu.current_budget) > 0 
                THEN ROUND((COALESCE(SUM(bu2.capital_budget_utilized + bu2.current_budget_utilized), 0) * 100.0 / SUM(bu.capital_budget + bu.current_budget)), 2)
                ELSE 0 
            END as utilizationRate')
            )
            ->leftJoin('budget_utilizations as bu2', 'bu.budget_update_id', '=', 'bu2.budget_update_id')
            ->join('mst_fiscal_year as fy', 'bu.financial_year_id', '=', 'fy.fiscal_year_id')
            // ->where('fy.fiscal_year', $selectedFiscalYear)
            ->groupBy('fy.fiscal_year_id', 'fy.fiscal_year')
            ->get()
            ->toArray();

        $convictionRate = [
            ['year' => '2019-20', 'rate' => 74],
            ['year' => '2020-21', 'rate' => 82],
            ['year' => '2021-22', 'rate' => 80],
            ['year' => '2022-23', 'rate' => 77],
        ];

        // CPI data
        $cpiData = CorruptionIndexScore::select('series', 'score', 'global_rank')
            ->orderBy('series')
            ->get()
            ->toArray();

        // NIA data
        $niaData = NationalIntegrityAssessment::select('series', 'Score', 'Level')
            ->orderBy('series')
            ->get()
            ->toArray();

        // ACA data
        $acaData = Assessment::select(
            'assessment_year',
            'independence_status_high',
            'financial_resources_high',
            'accountability_integrity_high',
            'detection_investigation_high',
            'prevention_outreach_high',
            'cooperation_relations_high'
        )
            // ->where('assessment_year', $startYear)
            ->get()
            ->toArray();

        // Get available fiscal years
        $fiscalYears = DB::table('mst_fiscal_year')
            ->select('fiscal_year_id', 'fiscal_year')
            ->orderBy('fiscal_year', 'desc')
            ->get();

        return Inertia::render('dashboard', [
            'objectiveStatusCount' => $objectiveStatusCount,
            'keyResultStatusCount' => $keyResultStatusCount,
            'kpiStatusCount' => $kpiStatusCount,
            'departmentPerformance' => $departmentPerformance,
            'budgetData' => $budgetData,
            'convictionRate' => $convictionRate,
            'cpiData' => $cpiData,
            'niaData' => $niaData,
            'acaData' => $acaData,
            'fiscalYears' => $fiscalYears
        ]);
    }

    private function calculatePerformanceObjectiveStatus($objective, $keyResults = null)
    {
        // Use the provided keyResults if available, otherwise use the relationship
        $keyResultsToUse = $keyResults ?? $objective->performanceKeyResults;

        // Check if keyResultsToUse is null or not countable
        if ($keyResultsToUse === null || !is_countable($keyResultsToUse)) {
            return 'at_risk'; // No key results, consider at risk
        }

        $totalKeyResults = count($keyResultsToUse);

        if ($totalKeyResults === 0) {
            return 'at_risk'; // No key results, consider at risk
        }

        $achievedKeyResults = 0;

        foreach ($keyResultsToUse as $keyResult) {
            $status = $this->calculatePerformanceKeyResultStatus($keyResult);
            if ($status === 'achieved') {
                $achievedKeyResults++;
            }
        }

        $achievementRate = $achievedKeyResults / $totalKeyResults;

        return $this->determineStatus($achievementRate);
    }

    /**
     * Calculate the status of an objective based on its key results
     * Using the formula: 
     * - Achieved if 100% of Key Results are achieved
     * - On Track if 50% to <100% of Key Results are achieved
     * - At Risk if <50% of Key Results are achieved
     */
    private function calculateObjectiveStatus($objective)
    {
        $totalKeyResults = count($objective->keyResults);

        if ($totalKeyResults === 0) {
            return 'at_risk'; // No key results, consider at risk
        }

        $achievedKeyResults = 0;

        foreach ($objective->keyResults as $keyResult) {
            $status = $this->calculateKeyResultStatus($keyResult);
            if ($status === 'achieved') {
                $achievedKeyResults++;
            }
        }

        $achievementRate = $achievedKeyResults / $totalKeyResults;

        return $this->determineStatus($achievementRate);
    }

    /**
     * Calculate the status of a key result based on its KPIs
     * Using the formula:
     * - Achieved if 100% of KPIs are achieved
     * - On Track if 50% to <100% of KPIs are achieved
     * - At Risk if <50% of KPIs are achieved
     */

    private function calculatePerformanceKeyResultStatus($keyResult)
    {
        // Use the correct relationship name - performanceKpis instead of kpis
        $kpisToUse = $keyResult->performanceKpis;

        // Check if kpisToUse is null or not countable
        if ($kpisToUse === null || !is_countable($kpisToUse)) {
            return 'at_risk'; // No KPIs, consider at risk
        }

        $totalKpis = count($kpisToUse);

        if ($totalKpis === 0) {
            return 'at_risk'; // No KPIs, consider at risk
        }

        $achievedKpis = 0;

        foreach ($kpisToUse as $kpi) {
            $status = $this->calculatePerformanceKpiStatus($kpi);
            if ($status === 'achieved') {
                $achievedKpis++;
            }
        }

        $achievementRate = $achievedKpis / $totalKpis;

        return $this->determineStatus($achievementRate);
    }

    private function calculateKeyResultStatus($keyResult)
    {
        $totalKpis = count($keyResult->kpis);

        if ($totalKpis === 0) {
            return 'at_risk'; // No KPIs, consider at risk
        }

        $achievedKpis = 0;

        foreach ($keyResult->kpis as $kpi) {
            $status = $this->calculateKpiStatus($kpi);
            if ($status === 'achieved') {
                $achievedKpis++;
            }
        }

        $achievementRate = $achievedKpis / $totalKpis;

        return $this->determineStatus($achievementRate);
    }

    /**
     * Calculate the status of a KPI based on its latest strategy update
     * KPIs are directly measurable - they're either achieved or not
     * Based on the achieved_status field: 1 = achieved, 2 or 3 = not achieved
     */

    private function calculatePerformanceKpiStatus($kpi)
    {
        // Check if updates relationship is loaded and has data
        if (!$kpi->relationLoaded('updates') || $kpi->updates->isEmpty()) {
            return 'not_achieved'; // No updates or relationship not loaded, consider not achieved
        }

        // Get the latest update (already ordered by created_on desc in eager loading)
        $latestUpdate = $kpi->updates->first();

        // KPI is achieved only if achieved_status = 1
        return $latestUpdate->achieved_status == 1 ? 'achieved' : 'not_achieved';
    }
    private function calculateKpiStatus($kpi)
    {
        // Get the latest strategy update for this KPI
        $latestUpdate = $kpi->strategyUpdate()
            ->latest('updated_on')
            ->first();

        if (!$latestUpdate) {
            return 'not_achieved'; // No updates, consider not achieved
        }

        // KPI is achieved only if achieved_status = 1
        return $latestUpdate->achieved_status == 1 ? 'achieved' : 'not_achieved';
    }

    /**
     * Determine status based on achievement rate using the formula:
     * - "Achieved" if Achievement rate = 1.0 (100%)
     * - "On Track" if 0.5 ≤ Achievement rate < 1.0 (50% to <100%)
     * - "At Risk" if Achievement rate < 0.5 (<50%)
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
     * This can be used for more detailed reporting
     */
    public function detailedPerformanceStatus()
    {
        $objectives = Objectives::with(['keyResults.kpis.strategyUpdate'])->get();

        $detailedStats = [
            'objectives' => [],
            'keyResults' => [],
            'kpis' => []
        ];

        foreach ($objectives as $objective) {
            $objectiveStats = $this->calculateObjectiveDetailedStatus($objective);
            $detailedStats['objectives'][] = $objectiveStats;

            foreach ($objective->keyResults as $keyResult) {
                $keyResultStats = $this->calculateKeyResultDetailedStatus($keyResult);
                $detailedStats['keyResults'][] = $keyResultStats;

                foreach ($keyResult->kpis as $kpi) {
                    $kpiStats = $this->calculateKpiDetailedStatus($kpi);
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
            $summary['kpiStatusCount'][$kpi['status'] === 'achieved' ? 'achieved' : 'not_achieved']++;
        }

        return Inertia::render('Admin/Dashboard/DetailedPerformance', [
            'detailedStats' => $detailedStats,
            'summary' => $summary
        ]);
    }

    /**
     * Calculate detailed status for an objective
     */
    private function calculateObjectiveDetailedStatus($objective)
    {
        $totalKeyResults = count($objective->keyResults);
        $achievedKeyResults = 0;

        foreach ($objective->keyResults as $keyResult) {
            $status = $this->calculateKeyResultStatus($keyResult);
            if ($status === 'achieved') {
                $achievedKeyResults++;
            }
        }

        $achievementRate = $totalKeyResults > 0 ? $achievedKeyResults / $totalKeyResults : 0;
        $status = $this->determineStatus($achievementRate);

        return [
            'id' => $objective->id,
            'name' => $objective->objective,
            'total_components' => $totalKeyResults,
            'achieved_components' => $achievedKeyResults,
            'achievement_rate' => $achievementRate,
            'status' => $status
        ];
    }

    /**
     * Calculate detailed status for a key result
     */
    private function calculateKeyResultDetailedStatus($keyResult)
    {
        $totalKpis = count($keyResult->kpis);
        $achievedKpis = 0;

        foreach ($keyResult->kpis as $kpi) {
            $status = $this->calculateKpiStatus($kpi);
            if ($status === 'achieved') {
                $achievedKpis++;
            }
        }

        $achievementRate = $totalKpis > 0 ? $achievedKpis / $totalKpis : 0;
        $status = $this->determineStatus($achievementRate);

        return [
            'id' => $keyResult->id,
            'name' => $keyResult->key_result,
            'objective_id' => $keyResult->objective_id,
            'total_components' => $totalKpis,
            'achieved_components' => $achievedKpis,
            'achievement_rate' => $achievementRate,
            'status' => $status
        ];
    }

    /**
     * Calculate detailed status for a KPI
     */
    private function calculateKpiDetailedStatus($kpi)
    {
        $latestUpdate = $kpi->strategyUpdate()
            ->latest('updated_on')
            ->first();

        $status = 'not_achieved';
        $achievedValue = null;
        $updateDate = null;

        if ($latestUpdate) {
            $status = $latestUpdate->achieved_status == 1 ? 'achieved' : 'not_achieved';
            $achievedValue = $latestUpdate->achieved_value;
            $updateDate = $latestUpdate->updated_on;
        }

        return [
            'id' => $kpi->id,
            'name' => $kpi->kpi,
            'key_result_id' => $kpi->keyresult_id,
            'target' => $kpi->target,
            'achieved_value' => $achievedValue,
            'update_date' => $updateDate,
            'status' => $status
        ];
    }
}