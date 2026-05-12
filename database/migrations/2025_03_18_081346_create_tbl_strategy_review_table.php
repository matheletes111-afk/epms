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
        Schema::create('tbl_strategy_review', function (Blueprint $table) {
            $table->id('strategy_review_id');
            $table->integer('review_strategy_type')->nullable(false);
            $table->foreignId('kpi_id')->constrained('kpis');
            $table->string('review_quarter', 500)->nullable();
            $table->integer('review_half_year')->nullable();
            $table->string('review_year', 5000)->nullable();
            $table->string('review_status')->nullable();
            $table->foreignId('updated_by')->constrained('users');
            $table->date('updated_on')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tbl_strategy_review');
    }
};
