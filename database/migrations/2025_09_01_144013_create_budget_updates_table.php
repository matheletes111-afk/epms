<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('budget_updates', function (Blueprint $table) {
            $table->id('budget_update_id');
            // Assuming the foreign key on 'mst_departments' is 'id', otherwise change the second argument.
            $table->foreignId('department_id');
            $table->foreignId('division_id')->nullable();
            $table->foreignId('financial_year_id');
            $table->decimal('current_budget', 15, 2)->default(0);
            $table->decimal('capital_budget', 15, 2)->default(0);
            $table->decimal('total_budget', 15, 2)->default(0);
            $table->text('remarks')->nullable();
            $table->foreignId('created_by')->constrained('users')->onDelete('cascade');
            $table->datetime('created_on');
            $table->foreignId('updated_by')->nullable()->constrained('users')->onDelete('cascade');
            $table->datetime('updated_on')->nullable();
            $table->timestamps();
            
          
            // Unique constraint to prevent duplicate entries for same department/division/financial_year
            $table->unique(['department_id', 'division_id', 'financial_year_id'], 'budget_unique_entry');
        });
    }

    public function down()
    {
        Schema::dropIfExists('budget_updates');
    }
};