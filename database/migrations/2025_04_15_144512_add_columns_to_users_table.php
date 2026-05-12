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
        Schema::table('users', function (Blueprint $table) {
            $table->string('citizenship_id_no', 50)->nullable()->after('remember_token');
            $table->string('eid_no', 50)->nullable()->after('citizenship_id_no');
            
            // Foreign key columns
            $table->string('role_id')->nullable()->after('eid_no');
            $table->string('designation_id')->nullable()->after('role_id');
            $table->string('department_id')->nullable()->after('designation_id');
            $table->string('division_id')->nullable()->after('department_id');
            
            // Audit columns
            $table->string('created_by')->nullable()->after('division_id');
            $table->string('updated_by')->nullable()->after('created_by');
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            //
        });
    }
};
