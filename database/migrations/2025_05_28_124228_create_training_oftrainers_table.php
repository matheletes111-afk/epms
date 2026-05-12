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
        Schema::create('training_oftrainers', function (Blueprint $table) {
            $table->id();
            $table->string('year')->nullable();
            $table->string('start_date')->nullable();
            $table->string('end_date')->nullable();
            $table->string('agency_type')->nullable();
            $table->string('agency_name')->nullable();
            $table->string('tag_group')->nullable();
            $table->string('no_of_male_participants')->nullable();
            $table->string('no_of_female_participants')->nullable();
            $table->text('remarks')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('training_oftrainers');
    }
};
