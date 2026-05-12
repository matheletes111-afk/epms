<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class HRstrength extends Model
{
     use HasFactory;

    protected $table = 'h_rstrengths';
    
    protected $fillable = [
        'fiscal_year_id',
        'department_id',
        'division_id',
        'female_count',
        'male_count',
        'total_count',
    ];

     public function department()
    {
        return $this->belongsTo(MstDepartment::class, 'department_id');
    }

    public function division()
    {
        return $this->belongsTo(MstDivision::class, 'division_id');
    }
   
    public function fiscalyear()
    {
        return $this->belongsTo(MstFinancialYear::class, 'fiscal_year_id');
    }
}
