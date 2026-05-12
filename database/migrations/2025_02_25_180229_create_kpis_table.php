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
        Schema::create('kpis', function (Blueprint $table) {
            $table->id();
            $table->string('five_year_plan');
            $table->foreignId('objective_id')->constrained();
            $table->foreignId('keyresult_id')->constrained();
            $table->string('kpi');
            $table->string('kpi_desc')->nullable();
            $table->string('weightage')->nullable();
            $table->string('baseline')->nullable();
            $table->string('baseline_year')->nullable();
            $table->string('target')->nullable();
            $table->string('target_year')->nullable();
            $table->string('data_source')->nullable();

            $table->string('kpi_created_by')->nullable(); // References users table
            $table->timestamp('kpi_created_on')->useCurrent()->nullable();
            $table->string('kpi_modified_by')->nullable();
            $table->timestamp('kpi_modified_on')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('kpis');
    }
};
