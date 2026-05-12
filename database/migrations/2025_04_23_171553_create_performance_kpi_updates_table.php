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
        Schema::create('performance_kpi_updates', function (Blueprint $table) {
            $table->id('performance_kpi_update_id');
            $table->string('performance_kpi_id');
            $table->string('achieved_value', 2000);
            $table->integer('achievement_status');
            $table->string('mov_file_path', 250);
            $table->float('capital_budget_utilized', 10, 2)->nullable();
            $table->float('current_budget_utilized', 10, 2)->nullable();
            $table->string('remarks', 2000)->nullable();
            $table->string('created_by')->nullable();
            $table->date('created_on');
            $table->string('modified_by')->nullable();
            $table->date('modified_on')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('performance_kpi_updates');
    }
};
