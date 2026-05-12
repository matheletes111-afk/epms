<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SystemStudyReport extends Model
{
    use HasFactory;

    protected $fillable = [
        'year',
        'agency_id',
        'title',
        'issues',
        'recommendation',
    ];

    public function agency()
    {
        return $this->belongsTo(Agency::class);
    }
}
