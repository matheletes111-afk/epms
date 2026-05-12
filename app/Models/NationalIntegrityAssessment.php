<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class NationalIntegrityAssessment extends Model
{
    protected $table = 'national_integrity_assessments'; // Table name


    protected $fillable = [
        'series','Score','Level','Remarks'
    ];

}
