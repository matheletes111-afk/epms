<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('mst_divisions', function (Blueprint $table) {
            $table->id('division_id');
            $table->foreignId('department_id');
            $table->string('division_name', 255); // Changed to string, as name shouldn't be an integer
            $table->string('phone_no', 10)->nullable();
            $table->string('email', 100)->nullable();
            $table->foreignId('created_by')->nullable()->constrained('users');
            $table->date('created_on')->nullable();
            $table->foreignId('modified_by')->nullable()->constrained('users');
            $table->date('modified_on')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists('mst_divisions');
    }
};
