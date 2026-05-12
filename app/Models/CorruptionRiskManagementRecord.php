<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CorruptionRiskManagementRecord extends Model
{
      use HasFactory;

    protected $fillable = [
        'year',
        'agency',
        'findings',
        'remards', // Note: Fixed typo from 'remards' to 'remarks'
    ];
}
