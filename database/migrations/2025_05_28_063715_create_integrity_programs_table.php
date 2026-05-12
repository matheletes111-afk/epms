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
        Schema::create('integrity_programs', function (Blueprint $table) {
            $table->id();
            $table->string('year')->nullable();
            $table->string('agency_type')->nullable();
            $table->string('agency_name')->nullable();
            $table->string('program_name')->nullable();
            $table->string('program_objective')->nullable();
            $table->text('program_description')->nullable();
            $table->text('program_duration')->nullable();
            $table->text('male_participants')->nullable();
            $table->text('female_participants')->nullable();
            $table->text('total_participants')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('integrity_programs');
    }
};
