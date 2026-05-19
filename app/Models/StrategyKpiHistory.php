<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StrategyKpiHistory extends Model
{
    use HasFactory;

    // Define the table name
    protected $table = 'tbl_strategy_kpis_history';

    // Define the primary key
    protected $primaryKey = 'strategy_kpi_history_id';

    // Disable timestamps if not using created_at and updated_at
    public $timestamps = false;

    // Define fillable fields
    protected $fillable = [
        'strategy_kpi_id',
        'strategy_key_results_id',
        'key_performance_indicator',
        'kpi_description',
        'kpi_weightage',
        'base_line_value',
        'base_line_year',
        'baseline_year_id',
        'target_value',
        'target_year',
        'target_year_id',
        'kpi_created_by',
        'kpi_created_on',
        'created_by',
        'created_on',
    ];

    // Relationships
    public function strategyKpi()
    {
        return $this->belongsTo(Kpi::class, 'strategy_kpi_id');
    }

    public function strategyKeyResult()
    {
        return $this->belongsTo(Keyresult::class, 'strategy_key_results_id');
    }

    public function kpiCreatedBy()
    {
        return $this->belongsTo(User::class, 'kpi_created_by');
    }

    public function createdBy()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}