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
        Schema::create('tbl_strategy_objectives_history', function (Blueprint $table) {
            $table->id('strategy_objectives_history_id');
            $table->unsignedBigInteger('stategy_objectives_id');
            $table->string('five_year_plan_id');
            $table->string('objective', 2000);
            $table->string('objective_description', 5000)->nullable();
            $table->unsignedBigInteger('strategy_created_by');
            $table->timestamp('strategy_objective_created_on')->useCurrent();
            $table->unsignedBigInteger('created_by');
            $table->timestamp('created_on')->useCurrent();
            $table->timestamps();

            // Foreign Key Constraints
            $table->foreign('stategy_objectives_id')->references('id')->on('objectives')->onDelete('cascade');
            $table->foreign('strategy_created_by')->references('id')->on('users')->onDelete('cascade');
            $table->foreign('created_by')->references('id')->on('users')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tbl_strategy_objectives_history');
    }
};
