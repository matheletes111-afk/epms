<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BusinessParticipant extends Model
{
    use HasFactory;

    protected $fillable = [
        'business_integrity_id',
        'name',
        'eid',
        'cid',
        'gender',
        'email',
        'mobile_no',
    ];

    public function integrity()
    {
        return $this->belongsTo(BusinessIntegrity::class, 'business_integrity_id');
    }
}