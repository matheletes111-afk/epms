<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StrategyObjectiveHistory extends Model
{
    use HasFactory;

    protected $table = 'tbl_strategy_objectives_history';
    protected $primaryKey = 'strategy_objectives_history_id';
    public $timestamps = false;

    protected $fillable = [
        'stategy_objectives_id',
        'five_year_plan_id',
        'objective',
        'objective_description',
        'strategy_objective_created_by',
        'strategy_objective_created_on',
        'created_by',
        'created_on'
    ];
}
