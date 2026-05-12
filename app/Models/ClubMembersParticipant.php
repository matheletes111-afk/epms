<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ClubMembersParticipant extends Model
{
    use HasFactory;

    protected $fillable = [
        'cid',
        'name',
        'gender',
        'grade',
        'member_since',
    ];

    protected $casts = [
        'member_since' => 'date',
    ];
}
