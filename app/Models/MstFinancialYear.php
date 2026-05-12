<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MstFinancialYear extends Model
{
    use HasFactory;

    // Define the table name
    protected $table = 'mst_fiscal_year';

    // Define the primary key
    protected $primaryKey = 'fiscal_year_id';

    // Disable timestamps if not using created_at and updated_at
    public $timestamps = false;

    // Define fillable fields
    protected $fillable = [
        'five_year_plan_id',
        'fiscal_year',
        'start_date',
        'end_date',
        'remarks',
        'created_by',
        'created_on',
        'modified_by',
        'modified_on',
    ];

    // Relationships
    public function fiveYearPlan()
    {
        return $this->belongsTo(FiveYearPlan::class, 'five_year_plan_id');
    }

    public function createdBy()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function modifiedBy()
    {
        return $this->belongsTo(User::class, 'modified_by');
    }

      public function budgetUpdates()
    {
        return $this->hasMany(BudgetUpdate::class, 'financial_year_id', 'fiscal_year_id');
    }
}