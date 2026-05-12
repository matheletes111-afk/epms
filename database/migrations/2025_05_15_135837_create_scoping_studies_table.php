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
        Schema::create('scoping_studies', function (Blueprint $table) {
            $table->id('scoping_studies_id');
            $table->string('year', 100);
            $table->string('study_name');
            $table->string('study_scope');
            $table->text('remarks')->nullable();
            $table->date('published_date');
            $table->date('end_date')->nullable();
            $table->string('published_by');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('scoping_studies');
    }
};
