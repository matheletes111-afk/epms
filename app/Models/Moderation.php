<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Moderation extends Model
{
     use HasFactory;

    protected $fillable = [
        'department_id',
        'division_id',
        'performance_score',
        'total_employees',
        'no_of_outstanding_employees',
        'no_of_very_good_employees',
        'no_of_good_employees',
        'no_need_improvement_employees',
    ];

    public function department()
    {
        return $this->belongsTo(MstDepartment::class, 'department_id');
    }

    public function division()
    {
        return $this->belongsTo(MstDivision::class, 'division_id');
    }

}
