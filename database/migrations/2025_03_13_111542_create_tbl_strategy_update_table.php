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
        Schema::create('tbl_strategy_update', function (Blueprint $table) {
            $table->id('strategic_kpi_update_id'); // Primary Key
            $table->foreignId('kpi_id')->constrained();
            $table->string('achieved_value', 500)->nullable();
            $table->foreignId('achieved_status'); // Foreign Key to mst_status
            $table->string('update_remarks', 5000)->nullable();
            $table->foreignId('updated_by'); // Foreign Key to users table
            $table->date('updated_on'); // Date field
            $table->timestamps();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tbl_strategy_update');
    }
};
