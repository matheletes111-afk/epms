<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class IntegrityVettingReport extends Model
{
    use HasFactory;

    protected $fillable = [
        'agency_id',
        'year',
        'ivr_issued',
        'no_records_category',
        'provisional_records_category',
        'records_category',
        'adverse_records_category',
    ];

    public function agency()
    {
        return $this->belongsTo(Agency::class);
    }
}
