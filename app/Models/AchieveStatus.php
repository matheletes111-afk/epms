<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AchieveStatus extends Model
{
    use HasFactory;

    protected $table = 'mst_achievement_status';

    protected $fillable = [
        'achievement_name'
    ];

    
}
