<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ScopingStudyReport extends Model
{
    use HasFactory;

    protected $fillable = [
        'agency_id',
        'year',
        'study_name',
        'study_description',
        'completion_date',
    ];

    public function agency()
    {
        return $this->belongsTo(Agency::class);
    }
}
