<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Recommendation extends Model
{
    protected $fillable = [
        'observation',
        'recommendation',
        'systemic_changes',
        'changes_implementation_deadline',
        'no_of_changes_implemented',
    ];
}

