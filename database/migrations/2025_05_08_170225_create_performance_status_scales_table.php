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
        Schema::create('performance_status_scales', function (Blueprint $table) {
            $table->id('performance_status_scale_id');
            $table->string('start_value', 250);
            $table->string('end_value', 250);
            $table->string('scale_rating');
            $table->string('remarks', 1000)->nullable();
            $table->integer('created_by');
            $table->date('created_on');
            $table->integer('modified_by')->nullable();
            $table->date('modified_on')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('performance_status_scales');
    }
};
