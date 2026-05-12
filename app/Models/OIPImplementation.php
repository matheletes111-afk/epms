<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;

use Illuminate\Database\Eloquent\Model;

class OIPImplementation extends Model
{
    use HasFactory;

    protected $fillable = [
        'year',
        'agency_name',
        'contact_email',
        'contact_phone',
        'score',
        'rating',
        'remarks',
    ];
}
