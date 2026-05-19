<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Kpi extends Model
{
    use HasFactory;

    protected $fillable = [
        'five_year_plan',
        'objective_id',
        'keyresult_id',
        'kpi',
        'kpi_desc',
        'weightage',
        'baseline',
        'baseline_year',
        'baseline_year_id',
        'target',
        'target_year',
        'target_year_id',
        'data_source',
        'measurement_unit',
        'kpi_created_by',
        'kpi_modified_by',
        'kpi_modified_on'
    ];

    protected $with = ['objective','keyresult'];

    public function fiveyearplan(){
        return $this->belongsTo(FiveYearPlan::class, 'five_year_plan');
    }

    public function baselineYear(){
        return $this->belongsTo(MstFinancialYear::class, 'baseline_year_id');
    }

    public function targetYear(){
        return $this->belongsTo(MstFinancialYear::class, 'target_year_id');
    }

    public function objective(){
        return $this->belongsTo(Objectives::class, 'objective_id');
    }
    
    public function keyresult(){
        return $this->belongsTo(Keyresult::class);
    }

    public function strategyUpdate(){
        return $this->hasMany(StrategyUpdate::class);
    }
}
