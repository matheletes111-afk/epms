<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PerformanceStatusScale extends Model
{
    use HasFactory;

    protected $table = 'performance_status_scales';
    
    protected $primaryKey = 'performance_status_scale_id';

    protected $fillable = [
        'start_value',
        'end_value',
        'scale_rating',
        'remarks',
        'created_by',
        'created_on',
        'modified_by',
        'modified_on'
    ];
    public $timestamps = false;
}