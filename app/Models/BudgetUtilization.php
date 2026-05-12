<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BudgetUtilization extends Model
{
    use HasFactory;

    protected $table = 'budget_utilizations';
    protected $primaryKey = 'budget_utilization_id';
    public $timestamps = false;

    protected $fillable = [
        'budget_update_id',
        'current_budget_utilized',
        'capital_budget_utilized',
        'total_budget_utilized',
        'utilization_date',
        'remarks',
        'created_by',
        'created_on',
        'updated_by',
        'updated_on'
    ];

    protected $casts = [
        'current_budget_utilized' => 'decimal:2',
        'capital_budget_utilized' => 'decimal:2',
        'total_budget_utilized' => 'decimal:2',
        'utilization_date' => 'date',
        'created_on' => 'datetime',
        'updated_on' => 'datetime'
    ];

    // Relationships
    public function budgetUpdate()
    {
        return $this->belongsTo(BudgetUpdate::class, 'budget_update_id');
    }

    public function createdBy()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updatedBy()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    // Calculate total utilized budget automatically
    public static function boot()
    {
        parent::boot();

        static::saving(function ($model) {
            $model->total_budget_utilized = $model->current_budget_utilized + $model->capital_budget_utilized;
        });
    }
}