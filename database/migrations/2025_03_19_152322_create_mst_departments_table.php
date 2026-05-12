<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('mst_departments', function (Blueprint $table) {
            $table->id('department_id');
            $table->string('department_name', 255); // Changed to string, as name shouldn't be an integer
            $table->string('phone_no', 10)->nullable();
            $table->string('email', 100)->nullable();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->date('created_on')->nullable();
            $table->foreignId('modified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->date('modified_on')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists('mst_departments');
    }
};
