<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\ThematicSessionParticipant; // ✅ Correct model

class ThematicSession extends Model
{
    use HasFactory;

    protected $fillable = [
        'year',
        'start_date',
        'end_date',
        'agency_type',
        'agency_name',
        'target_group',
        'no_of_males_participants',
        'no_of_female_participants',
        'remarks',
    ];

    public function participants()
{
    return $this->hasMany(\App\Models\ThematicSessionParticipant::class);
}

}
