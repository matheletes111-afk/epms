<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PerformanceKpi extends Model
{
    use HasFactory;

    protected $table = 'tbl_performance_kpis';
    protected $primaryKey = 'performance_kpis_id';
    public $timestamps = false;

    protected $fillable = [
        'performance_key_results_id',
        'key_performance_indicator',
        'kpi_description',
        'kpi_weightage',
        'base_line_value',
        'baseline_description',
        'target_value',
        'target_description',
        'trend_value_outstanding',
        'trend_value_very_good',
        'trend_value_good',
        'trend_value_fair',
        'capital_budget',
        'current_budget',
        'data_source',
        'measurement_unit',
        'review_status',
        'reason',
        'remarks',
        'created_by',
        'created_on',
        'reviewed_by',
        'reviewed_on',
        'modified_by',
        'modified_on'
    ];

    public function performanceKeyResult()
    {
        return $this->belongsTo(PerformanceKeyresult::class, 'performance_key_results_id');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function reviewer()
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }

    public function modifier()
    {
        return $this->belongsTo(User::class, 'modified_by');
    }

    // In your PerformanceKpi model
    public function updates()
    {
        return $this->hasMany(PerformanceKpiUpdate::class, 'performance_kpi_id', 'performance_kpis_id');
    }

    public function reviews()
    {
        return $this->hasMany(PerformanceReview::class, 'performance_kpi_id', 'performance_kpis_id');
    }
}