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
        Schema::create('moderations', function (Blueprint $table) {
            $table->id();
            $table->string('department_id')->nullable();
            $table->string('division_id')->nullable();
            $table->string('performance_score')->nullable();
            $table->string('total_employees')->nullable();
            $table->string('no_of_outstanding_employees')->nullable();
            $table->string('no_of_very_good_employees')->nullable();
            $table->string('no_of_good_employees')->nullable();
            $table->string('no_need_improvement_employees')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('moderations');
    }
};
