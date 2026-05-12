<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CaseInvestigationReport extends Model
{
    use HasFactory;

    protected $fillable = [
        'agency_id',
        'year',
        'cases_investigated',
        'individuals_implicated',
        'individuals_convicted',
        'restitutions_ordered',
    ];

    public function agency()
    {
        return $this->belongsTo(Agency::class, 'agency_id');
    }
}
