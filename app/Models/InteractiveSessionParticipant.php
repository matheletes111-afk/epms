<?php



namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InteractiveSessionParticipant extends Model
{
    use HasFactory;

    protected $fillable = [
        'interactive_session_id',
        'eid',
        'cid',
        'name',
        'gender',
        'position_level',
        'position_title',
        'email',
        'mobile_no',
    ];

    public function session()
    {
        return $this->belongsTo(InteractiveSessions::class, 'interactive_session_id');
    }
}
