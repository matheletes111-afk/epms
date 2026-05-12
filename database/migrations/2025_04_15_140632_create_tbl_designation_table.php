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
        Schema::create('tbl_designation', function (Blueprint $table) {
            // Primary key - using bigIncrements() is more standard in Laravel
            $table->id('designation_id'); // Equivalent to auto-incrementing unsigned big integer
            
            $table->string('designation_name', 100);
            $table->string('designation_description', 500)->nullable();
            
            // Timestamps
            $table->date('created_on')->nullable();
            $table->date('updated_on')->nullable();
            
            // Foreign keys - assuming standard Laravel users table
            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            
            // Foreign key constraints
            $table->foreign('created_by')->references('id')->on('users')->onDelete('set null');
            $table->foreign('updated_by')->references('id')->on('users')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tbl_designation');
    }
};