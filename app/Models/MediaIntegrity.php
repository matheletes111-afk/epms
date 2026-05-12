<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany; 

class MediaIntegrity extends Model
{
    use HasFactory;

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

    public function participants(): HasMany
    {
        return $this->hasMany(Participant::class);
    }
}
