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
        Schema::create('performance_reviews', function (Blueprint $table) {
            $table->id('performance_review_id'); // auto-incrementing primary key

            $table->integer('performance_review_type')->nullable(false);
            $table->string('performance_kpi_id');
            $table->string('review_quarter', 500);
            $table->integer('review_half_year');
            $table->string('review_year', 5000);
            $table->integer('review_status');
            $table->unsignedBigInteger('updated_by');
            $table->date('updated_on');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('performance_reviews');
    }
};
