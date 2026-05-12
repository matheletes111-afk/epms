<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Assessment extends Model
{
    use HasFactory;

    protected $table = 'assessments';
    protected $primaryKey = 'assessment_id';
    public $timestamps = false;

    protected $fillable = [
        'assessment_year',
        'independence_status_no_indicators',
        'independence_status_high',
        'independence_status_moderate',
        'independence_status_low',
        'financial_resources_no_indicators',
        'financial_resources_high',
        'financial_resources_moderate',
        'financial_resources_low',
        'accountability_integrity_no_indicators',
        'accountability_integrity_high',
        'accountability_integrity_moderate',
        'accountability_integrity_low',
        'detection_investigation_no_indicators',
        'detection_investigation_high',
        'detection_investigation_moderate',
        'detection_investigation_low',
        'prevention_outreach_no_indicators',
        'prevention_outreach_high',
        'prevention_outreach_moderate',
        'prevention_outreach_low',
        'cooperation_relations_no_indicators',
        'cooperation_relations_high',
        'cooperation_relations_moderate',
        'cooperation_relations_low',
        'created_by',
        'created_on',
        'modified_by',
        'modified_on',
    ];

    protected $casts = [
        'assessment_year' => 'integer',
        'created_on' => 'datetime',
        'modified_on' => 'datetime',
    ];

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function modifier()
    {
        return $this->belongsTo(User::class, 'modified_by');
    }
}