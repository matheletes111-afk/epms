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
        Schema::create('strategy_review_details', function (Blueprint $table) {
            $table->id('strategy_review_details_id', 100)->primary();
            
            // Foreign Keys
            $table->string('strategy_review_id', 100)->nullable(false);
            $table->string('strategy_kpi_id', 100)->nullable(false);
            
            // Review Data
            $table->string('review_status', 10);
            $table->text('reason', 5000)->nullable();
            $table->string('achievement_value', 10);
            $table->string('achievement_status', 10);
            $table->string('strategy_kpi_history_id', 100)->nullable();
            $table->text('remarks', 5000)->nullable();
            
            // Timestamps and Users
            $table->string('updated_by', 50);
            $table->date('updated_on');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('strategy_review_details');
    }
};
