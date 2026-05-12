<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Keyresult extends Model
{
    use HasFactory;

    protected $fillable = ['five_year_plan','objective_id','key_result','key_result_desc','created_by','modified_by','modified_on','responsible_department'];

    public function kpis(){
        return $this->hasMany(Kpi::class);
    }

    public function fiveyearplan(){
        return $this->belongsTo(FiveYearPlan::class, 'five_year_plan');
    }
    public function objective(){
        return $this->belongsTo(Objectives::class, 'objective_id');
    }
}
