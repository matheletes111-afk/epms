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
    Schema::create('corruption_index_scores', function (Blueprint $table) {
        $table->id();
        $table->unsignedInteger('series');
        $table->unsignedInteger('score');
        $table->unsignedInteger('global_rank');
        $table->unsignedInteger('confidence_range');
        $table->unsignedInteger('regional_rank');
        $table->text('remarks')->nullable();
        $table->string('report')->nullable();
        $table->timestamps();
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('corruption_index_scores');
    }
};
