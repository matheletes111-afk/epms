<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StrategyKeyResultsHistory extends Model
{
    use HasFactory;

    // Define the table name
    protected $table = 'tbl_strategy_key_results_history';

    // Define the primary key
    protected $primaryKey = 'strategy_key_results_history_id';

    // Disable timestamps if not using created_at and updated_at
    public $timestamps = false;

    // Define fillable fields
    protected $fillable = [
        'strategy_key_results_id',
        'strategy_objectives_id',
        'five_year_plan_id',
        'key_result',
        'key_result_description',
        'strategy_key_results_created_by',
        'strategy_key_results_created_on',
        'created_by',
        'created_on',
    ];

    // Relationships
    public function strategyKeyResult()
    {
        return $this->belongsTo(Keyresult::class, 'strategy_key_results_id');
    }

    public function strategyObjective()
    {
        return $this->belongsTo(Objectives::class, 'strategy_objectives_id');
    }

    public function fiveYearPlan()
    {
        return $this->belongsTo(FiveYearPlan::class, 'five_year_plan_id');
    }

    public function strategyKeyResultsCreatedBy()
    {
        return $this->belongsTo(User::class, 'strategy_key_results_created_by');
    }

    public function createdBy()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}