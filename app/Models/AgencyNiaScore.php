<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AgencyNiaScore extends Model
{
    use HasFactory;

    protected $fillable = [
        'fiscal_year_id',
        'agency_name',
        'nia_score',
        'level',
    ];

    public function fiscalYear()
    {
        return $this->belongsTo(MstFinancialYear::class, 'fiscal_year_id');
    }
}
