<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CorruptionIndexDataSources extends Model
{
      use HasFactory;

    protected $fillable = [
        'data_sources',
        'score',
        'remarks',
    ];
}
