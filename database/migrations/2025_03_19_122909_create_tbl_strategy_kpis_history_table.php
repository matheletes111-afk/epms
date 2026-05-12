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
        Schema::create('tbl_strategy_kpis_history', function (Blueprint $table) {
            $table->id('strategy_kpi_history_id'); // Primary key
            $table->foreignId('strategy_kpi_id')->constrained('kpis')->onDelete('cascade'); // Foreign key to kpis table
            $table->foreignId('strategy_key_results_id')->constrained('keyresults')->onDelete('cascade'); // Foreign key to keyresults table
            $table->string('key_performance_indicator', 2000); // KPI name
            $table->string('kpi_description', 5000); // KPI description
            $table->float('kpi_weightage', 10, 2); // KPI weightage
            $table->string('base_line_value', 500); // Baseline value
            $table->integer('base_line_year'); // Baseline year
            $table->string('target_value', 500); // Target value
            $table->integer('target_year'); // Target year
            $table->foreignId('kpi_created_by')->constrained('users')->onDelete('cascade'); // Foreign key to users table
            $table->date('kpi_created_on'); // KPI creation date
            $table->foreignId('created_by')->nullable()->constrained('users')->onDelete('cascade'); // Foreign key to users table
            $table->date('created_on')->nullable(); // Record creation date

            $table->timestamps(); // Optional: Adds created_at and updated_at columns
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tbl_strategy_kpis_history');
    }
};