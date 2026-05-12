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
        Schema::create('tbl_performance_objectives', function (Blueprint $table) {
            $table->id('performance_objective_id'); // Primary key
            $table->foreignId('strategy_key_results_id');
            $table->foreignId('department_id');
            $table->foreignId('division_id');
            $table->foreignId('five_year_plan_id');
            $table->foreignId('financial_year_id');
            $table->text('objective_description')->nullable(); // Objective description
            $table->text('objective_remarks')->nullable(); // Objective remarks
            $table->unsignedInteger('review_status')->nullable(); // Review status
            $table->foreignId('updated_by')->nullable()->constrained('users'); // Foreign key to users
            $table->date('updated_on')->nullable(); // Update date
            $table->foreignId('created_by')->nullable()->constrained('users'); // Foreign key to users
            $table->date('created_on')->nullable(); // Record creation date

            $table->timestamps(); // Optional: Adds created_at and updated_at columns
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tbl_performance_objectives');
    }
};