<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class IntegrityProgramParticipant extends Model
{
    use HasFactory;

    protected $fillable = [
        'integrity_program_id',
        'cid',
        'name',
        'gender',
        'grade',
        'member_since',
    ];

    public function integrityProgram()
    {
        return $this->belongsTo(IntegrityProgram::class);
    }
}
