<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Participant extends Model
{
    protected $table = 'thematic_session_participants'; // 👈 Add this line

   protected $fillable = [
    'eid',
    'cid',
    'name',
    'gender',
    'position_level',
    'position_title',
    'email',
    'mobile_no',
    'session_id',
    'thematic_session_id', // ✅ must be listed here
];

}
