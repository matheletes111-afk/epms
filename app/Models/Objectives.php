<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Objectives extends Model
{
    use HasFactory;

    protected $fillable = ['five_year_plan','objective','objective_desc','created_by','modified_by','modified_on'];

    public function keyResults(){
        return $this->hasMany(Keyresult::class, 'objective_id');
    }
    

    public function fiveyearplan(){
        return $this->belongsTo(FiveYearPlan::class, 'five_year_plan');
    }
}
