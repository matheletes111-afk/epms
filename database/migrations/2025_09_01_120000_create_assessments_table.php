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
        if (!Schema::hasTable('assessments')) {
            Schema::create('assessments', function (Blueprint $table) {
                $table->id('assessment_id');
                $table->integer('assessment_year');

                // Independence Status
                $table->integer('independence_status_no_indicators')->default(0);
                $table->integer('independence_status_high')->default(0);
                $table->integer('independence_status_moderate')->default(0);
                $table->integer('independence_status_low')->default(0);

                // Financial Resources
                $table->integer('financial_resources_no_indicators')->default(0);
                $table->integer('financial_resources_high')->default(0);
                $table->integer('financial_resources_moderate')->default(0);
                $table->integer('financial_resources_low')->default(0);

                // Accountability & Integrity
                $table->integer('accountability_integrity_no_indicators')->default(0);
                $table->integer('accountability_integrity_high')->default(0);
                $table->integer('accountability_integrity_moderate')->default(0);
                $table->integer('accountability_integrity_low')->default(0);

                // Detection & Investigation
                $table->integer('detection_investigation_no_indicators')->default(0);
                $table->integer('detection_investigation_high')->default(0);
                $table->integer('detection_investigation_moderate')->default(0);
                $table->integer('detection_investigation_low')->default(0);

                // Prevention & Outreach
                $table->integer('prevention_outreach_no_indicators')->default(0);
                $table->integer('prevention_outreach_high')->default(0);
                $table->integer('prevention_outreach_moderate')->default(0);
                $table->integer('prevention_outreach_low')->default(0);

                // Cooperation & Relations
                $table->integer('cooperation_relations_no_indicators')->default(0);
                $table->integer('cooperation_relations_high')->default(0);
                $table->integer('cooperation_relations_moderate')->default(0);
                $table->integer('cooperation_relations_low')->default(0);

                // Creators and modifiers
                $table->unsignedBigInteger('created_by')->nullable();
                $table->timestamp('created_on')->nullable();
                $table->unsignedBigInteger('modified_by')->nullable();
                $table->timestamp('modified_on')->nullable();

                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('assessments');
    }
};
