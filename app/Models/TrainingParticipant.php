<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TrainingParticipant extends Model
{
    use HasFactory;

    protected $fillable = [
        'training_of_trainers_id',
        'eid',
        'cid',
        'name',
        'gender',
        'position_level',
        'position_title',
        'email',
        'mobile',
    ];

    public function training()
    {
        return $this->belongsTo(TrainingOftrainers::class, 'training_of_trainers_id');
    }
}

