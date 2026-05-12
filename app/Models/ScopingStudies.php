<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ScopingStudies extends Model
{
     use HasFactory;

    protected $primaryKey = 'scoping_studies_id';
    
    protected $fillable = [
        'year',
        'study_name',
        'study_scope',
        'remarks',
        'published_date',
        'end_date',
        'published_by',
    ];
}
