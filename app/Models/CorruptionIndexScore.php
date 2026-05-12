<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CorruptionIndexScore extends Model
{
    use HasFactory;

    protected $fillable = [
        'series',
        'score',
        'global_rank',
        'confidence_range',
        'regional_rank',
        'remarks',
        'report',
    ];
}
?>