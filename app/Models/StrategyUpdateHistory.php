<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StrategyUpdateHistory extends Model
{
    use HasFactory;

    // Define the table name
    protected $table = 'tbl_strategy_update_history';

    // Define the primary key
    protected $primaryKey = 'strategy_update_history_id';

    // Disable timestamps if not using created_at and updated_at
    public $timestamps = false;

    // Define fillable fields
    protected $fillable = [
        'strategic_kpi_update_id',
        'strategy_kpi_id',
        'achieved_value',
        'achieved_status',
        'update_remarks',
        'strategy_updated_by',
        'strategy_updated_on',
        'created_by',
        'created_on',
    ];

    // Relationships
    public function strategicKpiUpdate()
    {
        return $this->belongsTo(StrategyUpdate::class, 'strategic_kpi_update_id');
    }

    public function strategyKpi()
    {
        return $this->belongsTo(Kpi::class, 'strategy_kpi_id');
    }

    public function strategyUpdatedBy()
    {
        return $this->belongsTo(User::class, 'strategy_updated_by');
    }

    public function createdBy()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}