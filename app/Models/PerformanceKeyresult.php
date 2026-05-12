<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PerformanceKeyresult extends Model
{
    use HasFactory;

    // Define the table name
    protected $table = 'tbl_performance_key_results';

    // Define the primary key
    protected $primaryKey = 'performance_key_results_id';

    // Disable timestamps if not using created_at and updated_at
    public $timestamps = false;

    // Define fillable fields
    protected $fillable = [
        'performance_objectives_id',
        'fiscal_year_id',
        'key_result',
        'key_result_description',
        'review_status',
        'modified_by',
        'modified_on',
        'created_by',
        'created_on',
    ];

    // Relationships

    public function performanceObjective()
    {
        return $this->belongsTo(PerformanceObjective::class, 'performance_objectives_id');
    }

    // In App\Models\PerformanceKeyresult
    public function performanceKpis()
    {
        return $this->hasMany(PerformanceKpi::class, 'performance_key_results_id');
    }


    public function financialYear()
    {
        return $this->belongsTo(MstFinancialYear::class, 'fiscal_year_id');
    }

}