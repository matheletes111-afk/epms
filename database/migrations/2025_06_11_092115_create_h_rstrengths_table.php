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
        Schema::create('h_rstrengths', function (Blueprint $table) {
            $table->id();
            $table->string('fiscal_year_id')->nullable();
            $table->string('department_id')->nullable();
            $table->string('division_id')->nullable();
            $table->string('female_count')->nullable();
            $table->string('male_count')->nullable();
            $table->string('total_count')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('h_rstrengths');
    }
};
