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
        Schema::create('permissions', function (Blueprint $table) {
            $table->id('role_permission_id');
            $table->string('role_id');
            $table->string('menu_id');
            $table->string('sub_menu_id')->nullable(); // optional
            $table->boolean('permission_add')->default(false);
            $table->boolean('permission_edit')->default(false);
            $table->boolean('permission_view')->default(false);
            $table->string('created_by')->nullable();
            $table->date('created_on')->nullable(); // stored as Date
            $table->string('updated_by')->nullable();
            $table->date('updated_on')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('permissions');
    }
};
