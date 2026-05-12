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
        Schema::create('tbl_performance_key_results', function (Blueprint $table) {
            $table->id('performance_key_results_id');
            $table->string('performance_objectives_id');
            $table->string('fiscal_year_id');
            $table->string('key_result', 2000);
            $table->text('key_result_description')->nullable();
            $table->integer('review_status')->nullable();
            $table->string('created_by');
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
        Schema::dropIfExists('tbl_performance_key_results');
    }
};