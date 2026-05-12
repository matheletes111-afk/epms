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
        Schema::create('tbl_strategy_update_history', function (Blueprint $table) {
            $table->id('strategy_update_history_id'); // Primary key
            $table->foreignId('strategic_kpi_update_id'); // Foreign key to tbl_strategy_update
            $table->foreignId('strategy_kpi_id')->constrained('kpis')->onDelete('cascade'); // Foreign key to tbl_strategy_kpis
            $table->string('achieved_value', 500)->nullable(); // Achieved value
            $table->foreignId('achieved_status')->nullable(); // Foreign key to mst_status
            $table->string('update_remarks', 5000)->nullable(); // Update remarks
            $table->foreignId('strategy_updated_by')->nullable()->constrained('users')->onDelete('cascade'); // Foreign key to users
            $table->date('strategy_updated_on')->nullable(); // Update date
            $table->foreignId('created_by')->nullable()->constrained('users')->onDelete('cascade'); // Foreign key to users
            $table->date('created_on')->nullable(); // Record creation date

            $table->timestamps(); // Optional: Adds created_at and updated_at columns
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tbl_strategy_update_history');
    }
};