<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PerformanceKpiUpdate extends Model
{
    use HasFactory;

    protected $table = 'performance_kpi_updates';
    protected $primaryKey = 'performance_kpi_update_id';
    public $timestamps = false;

    protected $fillable = [
        'performance_kpi_id',
        'achieved_value',
        'achievement_status',
        'mov_file_path',
        'capital_budget_utilized',
        'current_budget_utilized',
        'remarks',
        'achievement_description',
        'created_by',
        'created_on',
        'modified_by',
        'modified_on'
    ];

    protected $casts = [
        'created_on' => 'date:Y-m-d',
        'modified_on' => 'date:Y-m-d',
        'capital_budget_utilized' => 'float',
        'current_budget_utilized' => 'float'
    ];

    // Relationships
    public function performanceKpi()
    {
        return $this->belongsTo(PerformanceKpi::class, 'performance_kpi_id', 'performance_kpis_id');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function modifier()
    {
        return $this->belongsTo(User::class, 'modified_by');
    }
}