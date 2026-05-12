<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ComplaintsReport extends Model
{
    use HasFactory;

    protected $fillable = [
        'agency_id',
        'year',
        'complaints_received',
        'qualified_for_investigation',
        'information_enrichment',
        'administrative_enquiry',
        'share_for_action',
        'information_gathering',
    ];

    public function agency()
    {
        return $this->belongsTo(Agency::class, 'agency_id');
    }
}
