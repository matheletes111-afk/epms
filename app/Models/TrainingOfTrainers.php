<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TrainingOfTrainers extends Model
{
    use HasFactory;

    protected $table = 'training_oftrainers'; // correct table

    protected $fillable = [
        'year',
        'start_date',
        'end_date',
        'agency_type',
        'agency_name',
        'tag_group',
        'no_of_male_participants',
        'no_of_female_participants',
        'remarks',
    ];

    public function participants()
    {
        return $this->hasMany(\App\Models\TrainingParticipant::class, 'training_of_trainers_id');
    }
}




