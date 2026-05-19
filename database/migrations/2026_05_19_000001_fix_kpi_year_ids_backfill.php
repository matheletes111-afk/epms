<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Helper function to resolve or create fiscal year
        $getOrCreateFiscalYear = function ($yearStr) {
            if (empty($yearStr)) {
                return null;
            }

            // Normalize yearStr. If it's a 4-digit number (e.g. "2023"), we want to find/create "2023-2024"
            $fiscalYearName = $yearStr;
            if (preg_match('/^\d{4}$/', $yearStr)) {
                $nextYear = (int)$yearStr + 1;
                $fiscalYearName = $yearStr . '-' . $nextYear;
            }

            // Look up by exact match or starting with the year (e.g. "2023-")
            $id = DB::table('mst_fiscal_year')
                ->where('fiscal_year', $fiscalYearName)
                ->orWhere('fiscal_year', 'like', $yearStr . '-%')
                ->value('fiscal_year_id');

            if ($id) {
                return $id;
            }

            // If not found, let's create it dynamically
            $planId = DB::table('mst_five_year_plan')->orderBy('five_year_plan_id', 'asc')->value('five_year_plan_id');
            if (!$planId) {
                return null;
            }

            $userId = DB::table('users')->orderBy('id', 'asc')->value('id');
            if (!$userId) {
                return null;
            }

            $startYear = preg_match('/^\d{4}$/', $yearStr) ? (int)$yearStr : (int)substr($yearStr, 0, 4);
            $startDate = $startYear . '-07-01';
            $endDate = ($startYear + 1) . '-06-30';

            return DB::table('mst_fiscal_year')->insertGetId([
                'five_year_plan_id' => $planId,
                'fiscal_year' => $fiscalYearName,
                'start_date' => $startDate,
                'end_date' => $endDate,
                'remarks' => 'Auto-created for KPI migration compatibility',
                'created_by' => $userId,
                'created_on' => now(),
            ]);
        };

        // Correct baseline_year_id and target_year_id on the kpis table
        try {
            $kpis = DB::table('kpis')->get();
            foreach ($kpis as $kpi) {
                $baselineId = $getOrCreateFiscalYear($kpi->baseline_year);
                $targetId = $getOrCreateFiscalYear($kpi->target_year);

                DB::table('kpis')->where('id', $kpi->id)->update([
                    'baseline_year_id' => $baselineId,
                    'target_year_id' => $targetId,
                ]);
            }
        } catch (\Exception $e) {
            // Log/ignore
        }

        // Correct baseline_year_id and target_year_id on the tbl_strategy_kpis_history table
        try {
            $history = DB::table('tbl_strategy_kpis_history')->get();
            foreach ($history as $h) {
                $baselineId = $getOrCreateFiscalYear($h->base_line_year);
                $targetId = $getOrCreateFiscalYear($h->target_year);

                DB::table('tbl_strategy_kpis_history')->where('strategy_kpi_history_id', $h->strategy_kpi_history_id)->update([
                    'baseline_year_id' => $baselineId,
                    'target_year_id' => $targetId,
                ]);
            }
        } catch (\Exception $e) {
            // Log/ignore
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // No schema change here, just resetting values is optional. We can null them out if requested,
        // but typically a down method for corrective data backfill is empty or no-op.
    }
};
