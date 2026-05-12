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
        Schema::create('mst_five_year_plan', function (Blueprint $table) {
            $table->id('five_year_plan_id');
            $table->string('five_year_plan_name', 250)->nullable(false);
            $table->date('start_date')->nullable(false);
            $table->date('end_date')->nullable(false);
            $table->string('remarks', 1000)->nullable();
            $table->string('created_by')->nullable();
            $table->date('created_on')->nullable();
            $table->string('modified_by')->nullable();
            $table->date('modified_on')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('mst_five_year_plan');
    }
};
