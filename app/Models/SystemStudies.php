<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SystemStudies extends Model
{
     use HasFactory;

    protected $fillable = [
       'year',
        'agency_name',
        'system_study',
        'objective',
        'start_date',
        'end_date',
        'remarks',
    ];
}
