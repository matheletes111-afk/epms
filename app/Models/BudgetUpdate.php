<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BudgetUpdate extends Model
{
    use HasFactory;

   protected $table = 'budget_updates';
    protected $primaryKey = 'budget_update_id';
    public $timestamps = false;

    protected $fillable = [
        'department_id',
        'division_id',
        'financial_year_id', // This references mst_fiscal_year.fiscal_year_id
        'current_budget',
        'capital_budget',
        'total_budget',
        'remarks',
        'created_by',
        'created_on',
        'updated_by',
        'updated_on'
    ];

     protected $casts = [
        'current_budget' => 'decimal:2',
        'capital_budget' => 'decimal:2',
        'total_budget' => 'decimal:2',
        'created_on' => 'datetime',
        'updated_on' => 'datetime'
    ];

    // Relationships
    public function financialYear()
    {
        return $this->belongsTo(MstFinancialYear::class, 'financial_year_id', 'fiscal_year_id');
    }
   

    // Relationships
    public function department()
    {
        return $this->belongsTo(MstDepartment::class, 'department_id');
    }

    public function division()
    {
        return $this->belongsTo(MstDivision::class, 'division_id');
    }


    public function createdBy()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updatedBy()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

     public function utilizations()
    {
        return $this->hasMany(BudgetUtilization::class, 'budget_update_id');
    }

    // Calculate total budget automatically
    public static function boot()
    {
        parent::boot();

        static::saving(function ($model) {
            $model->total_budget = $model->current_budget + $model->capital_budget;
        });
    }
}