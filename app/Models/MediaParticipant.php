<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MediaParticipant extends Model
{
    use HasFactory;

    protected $fillable = [
        'media_integrity_id',
        'name',
        'eid',
        'cid',
        'gender',
        'email',
        'mobile_no',
    ];

    public function mediaIntegrity()
    {
        return $this->belongsTo(MediaIntegrity::class);
    }
}
