<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FiveYearPlan extends Model
{
    use HasFactory;

    protected $table = 'mst_five_year_plan';
    protected $primaryKey = 'five_year_plan_id';
    public $timestamps = true; // Keep it if you're using timestamps

    protected $fillable = [
        'five_year_plan_name',
        'start_date',
        'end_date',
        'remarks',
        'created_by',
        'created_on',
        'modified_by',
        'modified_on'
    ];

    public function objectives(){
        return $this->hasMany(Objectives::class, 'five_year_plan');
    }
}
