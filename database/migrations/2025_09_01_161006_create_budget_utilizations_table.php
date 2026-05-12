<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('budget_utilizations', function (Blueprint $table) {
            $table->id('budget_utilization_id');
            $table->foreignId('budget_update_id');
            $table->decimal('current_budget_utilized', 15, 2)->default(0);
            $table->decimal('capital_budget_utilized', 15, 2)->default(0);
            $table->decimal('total_budget_utilized', 15, 2)->default(0);
            $table->date('utilization_date');
            $table->text('remarks')->nullable();
            $table->foreignId('created_by');
            $table->datetime('created_on');
            $table->foreignId('updated_by')->nullable();
            $table->datetime('updated_on')->nullable();
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('budget_utilizations');
    }
};