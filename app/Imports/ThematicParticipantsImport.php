<?php

namespace App\Imports;

use App\Models\Participant;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;

class ThematicParticipantsImport implements ToCollection
{
    protected $sessionId;
    protected $thematicSessionId;

    public function __construct($sessionId, $thematicSessionId)
    {
        $this->sessionId = $sessionId;
        $this->thematicSessionId = $thematicSessionId;
    }

    public function collection(Collection $rows)
    {
        foreach ($rows->skip(1) as $row) {
            Participant::create([
    'eid' => $row[0],
    'cid' => $row[1],
    'name' => $row[2],
    'gender' => $row[3],
    'position_level' => $row[4],
    'position_title' => $row[5],
    'email' => $row[6],
    'mobile_no' => $row[7],
    'session_id' => $this->sessionId,
    'thematic_session_id' => $this->thematicSessionId, // ✅ Add this line
]);

        }
    }
}
