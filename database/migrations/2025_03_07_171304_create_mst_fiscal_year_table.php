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
        Schema::create('mst_fiscal_year', function (Blueprint $table) {
            $table->id('fiscal_year_id');
            $table->unsignedBigInteger('five_year_plan_id');
            $table->string('fiscal_year', 250);
            $table->date('start_date');
            $table->date('end_date');
            $table->string('remarks', 1000)->nullable();
            $table->unsignedBigInteger('created_by');
            $table->timestamp('created_on')->useCurrent();
            $table->unsignedBigInteger('modified_by')->nullable();
            $table->timestamp('modified_on')->nullable()->useCurrentOnUpdate();

            $table->foreign('five_year_plan_id')->references('five_year_plan_id')->on('mst_five_year_plan');
            $table->foreign('created_by')->references('id')->on('users');
            $table->foreign('modified_by')->references('id')->on('users');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('mst_fiscal_year');
    }
};
