<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StrategyKeyResultHistory extends Model
{
    protected $table = 'tbl_strategy_key_results_history';
    protected $primaryKey = 'strategy_key_results_history_id';
    public $timestamps = false;

    protected $fillable = [
        'strategy_key_results_id',
        'stategy_objectives_id',
        'five_year_plan_id',
        'key_result',
        'key_result_description',
        'strategy_keyresult_created_by',
        'strategy_keyres_created_on',
        'created_by',
        'created_on'
    ];
}
