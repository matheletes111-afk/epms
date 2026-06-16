<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PerformanceObjective extends Model
{
    use HasFactory;

    // Define the table name
    protected $table = 'tbl_performance_objectives';

    // Define the primary key
    protected $primaryKey = 'performance_objective_id';

    // Disable timestamps if not using created_at and updated_at
    public $timestamps = false;

    // Define fillable fields
    protected $fillable = [
        'strategy_key_results_id',
        'department_id',
        'responsible_departments',
        'division_id',
        'five_year_plan_id',
        'financial_year_id',
        'objective_description',
        'objective_remarks',
        'review_status',
        'updated_by',
        'updated_on',
        'created_by',
        'created_on',
    ];

    protected $casts = [
        'responsible_departments' => 'array',
    ];

    protected $appends = ['responsible_department_names'];

    public function getResponsibleDepartmentNamesAttribute()
    {
        if (!$this->responsible_departments || !is_array($this->responsible_departments)) {
            return $this->department?->department_name ?: '-';
        }

        return MstDepartment::whereIn('department_id', $this->responsible_departments)
            ->pluck('department_name')
            ->implode(', ');
    }

    // Relationships
    public function strategyKeyResult()
    {
        return $this->belongsTo(Keyresult::class, 'strategy_key_results_id');
    }

    // In App\Models\PerformanceObjective
    public function performanceKeyResults()
    {
        return $this->hasMany(PerformanceKeyresult::class, 'performance_objectives_id');
    }

    public function department()
    {
        return $this->belongsTo(MstDepartment::class, 'department_id');
    }

    public function division()
    {
        return $this->belongsTo(MstDivision::class, 'division_id');
    }

    public function fiveYearPlan()
    {
        return $this->belongsTo(FiveYearPlan::class, 'five_year_plan_id');
    }

    public function financialYear()
    {
        return $this->belongsTo(MstFinancialYear::class, 'financial_year_id');
    }

    public function updatedBy()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public function createdBy()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}