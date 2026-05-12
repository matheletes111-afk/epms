<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CsoParticipant extends Model
{
    use HasFactory;

    protected $fillable = [
        'eid',
        'cid',
        'name',
        'gender',
        'email',
        'phone',
        'cso_particpants_id',
    ];
}
