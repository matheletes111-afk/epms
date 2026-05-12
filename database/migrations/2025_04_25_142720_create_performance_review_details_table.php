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
        Schema::create('performance_review_details', function (Blueprint $table) {
            $table->id('performance_review_details_id');
            $table->string('performance_review_id');
            $table->string('performance_kpi_id');
            $table->integer('review_status')->nullable();
            $table->string('reason', 5000)->nullable();
            $table->integer('achievement_value')->nullable();
            $table->integer('achievement_status')->nullable();
            $table->decimal('capital_budget_utilized', 10, 2)->nullable();
            $table->decimal('current_budget_utilized', 10, 2)->nullable();
            $table->string('performance_kpi_history_id')->nullable();
            $table->string('remarks', 5000)->nullable();
            $table->integer('review_approval_status')->nullable();
            $table->string('review_approval_remarks', 1000)->nullable();
            $table->string('mov_file_path', 100)->nullable();
            $table->string('updated_by')->nullable();
            $table->date('updated_on')->nullable();
            $table->string('approval_review_by')->nullable();
            $table->date('approval_review_on')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('performance_review_details');
    }
};
