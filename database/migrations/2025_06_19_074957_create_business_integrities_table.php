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
        Schema::create('business_integrities', function (Blueprint $table) {
            $table->id();
            $table->string('year')->nullable();
            $table->string('agency_type')->nullable();
            $table->string('agency_name')->nullable();
            $table->string('program_name')->nullable();
            $table->string('program_objective')->nullable();
            $table->string('program_description')->nullable();
            $table->string('program_duration')->nullable();
            $table->string('male_participants')->nullable();
            $table->string('female_participants')->nullable();
            $table->string('total_participants')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('business_integrities');
    }
};
