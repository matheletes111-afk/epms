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
        Schema::create('interactive_sessions', function (Blueprint $table) {
            $table->id();
            $table->string('year');
            $table->string('start_date');
            $table->string('end_date');
            $table->string('agency_type');
            $table->string('agency_name');
            $table->string('target_group');
            $table->string('no_of_males_participants');
            $table->string('no_of_female_participants');
            $table->text('remarks');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('interactive_sessions');
    }
};
