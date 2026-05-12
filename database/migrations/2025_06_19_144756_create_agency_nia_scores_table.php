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
        Schema::create('agency_nia_scores', function (Blueprint $table) {
            $table->id();
            $table->string('fiscal_year_id'); // come from MstFinancialYear table
            $table->string('agency_name')->nullable();
            $table->string('nia_score')->nullable();
            $table->string('level')->nullable(); //good, very good dropdown
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('agency_nia_scores');
    }
};
