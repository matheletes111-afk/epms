<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
     use HasFactory;

    protected $fillable = [
        'course_name',
        'course_objective',
        'course_desc',
        'course_duration',
        'course_delivery_channel',
    ];

    public function participants()
{
    return $this->hasMany(ElearningParticipant::class);
}

}
