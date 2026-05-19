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
        // Add foreign key IDs to the kpis table
        Schema::table('kpis', function (Blueprint $table) {
            $table->unsignedBigInteger('baseline_year_id')->nullable()->after('baseline');
            $table->unsignedBigInteger('target_year_id')->nullable()->after('target');

            $table->foreign('baseline_year_id')->references('fiscal_year_id')->on('mst_fiscal_year')->onDelete('set null');
            $table->foreign('target_year_id')->references('fiscal_year_id')->on('mst_fiscal_year')->onDelete('set null');
        });

        // Add ID columns to the tbl_strategy_kpis_history table
        Schema::table('tbl_strategy_kpis_history', function (Blueprint $table) {
            $table->unsignedBigInteger('baseline_year_id')->nullable()->after('base_line_value');
            $table->unsignedBigInteger('target_year_id')->nullable()->after('target_value');
        });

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

        // Backfill existing data where baseline_year or target_year strings match master entries
        try {
            $kpis = DB::table('kpis')->get();
            foreach ($kpis as $kpi) {
                $baselineId = $getOrCreateFiscalYear($kpi->baseline_year);
                $targetId = $getOrCreateFiscalYear($kpi->target_year);

                if ($baselineId || $targetId) {
                    DB::table('kpis')->where('id', $kpi->id)->update([
                        'baseline_year_id' => $baselineId,
                        'target_year_id' => $targetId,
                    ]);
                }
            }
        } catch (\Exception $e) {
            // Log/ignore errors during backfill to avoid failing migrations on clean databases
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('kpis', function (Blueprint $table) {
            $table->dropForeign(['baseline_year_id']);
            $table->dropForeign(['target_year_id']);
            $table->dropColumn(['baseline_year_id', 'target_year_id']);
        });

        Schema::table('tbl_strategy_kpis_history', function (Blueprint $table) {
            $table->dropColumn(['baseline_year_id', 'target_year_id']);
        });
    }
};
