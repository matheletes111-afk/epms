<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('keyresults', function (Blueprint $table) {
            $table->id();
            $table->string('five_year_plan');
            $table->foreignId('objective_id')->constrained();
            $table->string('key_result');
            $table->string('key_result_desc')->nullable();
            $table->string('created_by')->nullable(); // References users table
            $table->timestamp('created_on')->useCurrent()->nullable();
            $table->string('modified_by')->nullable();
            $table->timestamp('modified_on')->nullable();
            $table->timestamps();


        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('keyresults');
    }
};
