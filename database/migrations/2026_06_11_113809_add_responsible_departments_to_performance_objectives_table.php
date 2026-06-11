<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('tbl_performance_objectives', function (Blueprint $table) {
            $table->text('responsible_departments')->nullable()->after('department_id');
        });

        // Backfill existing data
        $objectives = DB::table('tbl_performance_objectives')->get();
        foreach ($objectives as $objective) {
            $keyResult = DB::table('keyresults')->where('id', $objective->strategy_key_results_id)->first();
            if ($keyResult && $keyResult->responsible_department) {
                DB::table('tbl_performance_objectives')
                    ->where('performance_objective_id', $objective->performance_objective_id)
                    ->update(['responsible_departments' => $keyResult->responsible_department]);
            }
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('tbl_performance_objectives', function (Blueprint $table) {
            $table->dropColumn('responsible_departments');
        });
    }
};
