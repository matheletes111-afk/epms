<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CsoManagement extends Model
{
    use HasFactory;

    protected $table="cso_management";

    protected $fillable = [
        'year',
        'agency_type',
        'agency_name',
        'program_name',
        'program_objective',
        'program_description',
        'program_duration',
        'male_participants',
        'female_participants',
        'total_participants',
        
    ];
}
