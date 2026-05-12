<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AssetDeclarationReport extends Model
{
    use HasFactory;

    protected $fillable = [
        'agency_id',
        'year',
        'person_covered',
        'declarants',
        'late_declarants',
        'non_declarants',
        'compliance',
    ];

    public function agency()
    {
        return $this->belongsTo(Agency::class, 'agency_id');
    }
}
