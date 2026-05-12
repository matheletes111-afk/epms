<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ElearningParticipant extends Model
{
    use HasFactory;

    protected $fillable = [
        'course_id',
        'name',
        'eid',
        'cid',
        'gender',
        'type',
        'agency',
        'completion',
        'email',
        'phone',
    ];

    public function course()
    {
        return $this->belongsTo(Course::class);
    }
}
