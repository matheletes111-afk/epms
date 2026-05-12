<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('tbl_performance_kpis', function (Blueprint $table) {
            $table->id('performance_kpis_id');
            $table->string('performance_key_results_id');
            $table->string('key_performance_indicator', 2000);
            $table->string('kpi_description', 5000);
            $table->decimal('kpi_weightage', 10, 2);
            $table->string('base_line_value', 500);
            $table->string('target_value', 500);
            $table->decimal('trend_value_outstanding', 10, 2)->nullable();
            $table->decimal('trend_value_very_good', 10, 2)->nullable();
            $table->decimal('trend_value_good', 10, 2)->nullable();
            $table->decimal('trend_value_fair', 10, 2)->nullable();
            $table->decimal('capital_budget', 10, 2)->nullable();
            $table->decimal('current_budget', 10, 2)->nullable();
            $table->string('data_source', 5000)->nullable();
            $table->string('review_status')->nullable();
            $table->string('reason', 1000)->nullable();
            $table->string('remarks', 1000)->nullable();
            $table->string('created_by');
            $table->date('created_on');
            $table->string('reviewed_by')->nullable();
            $table->date('reviewed_on')->nullable();
            $table->string('modified_by')->nullable();
            $table->date('modified_on')->nullable();
        });
    }

    public function down()
    {
        Schema::dropIfExists('tbl_performance_kpis');
    }
};