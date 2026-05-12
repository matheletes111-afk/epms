<?php

// app/Imports/InteractiveSessionParticipantImport.php

namespace App\Imports;

use App\Models\InteractiveSessionParticipant;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class InteractiveSessionParticipantImport implements ToCollection, WithHeadingRow
{
    protected $interactiveSessionId;

    public function __construct($interactiveSessionId)
    {
        $this->interactiveSessionId = $interactiveSessionId;
    }

   public function collection(Collection $rows)
{
    // dd($rows);
    foreach ($rows as $row) {
        
        try {
            InteractiveSessionParticipant::create([
                'interactive_session_id' => $this->interactiveSessionId,
                'eid' => $row['eid'] ?? null,
                'cid' => $row['cid'] ?? null,
                'name' => $row['name'] ?? null,
                'gender' => $row['gender'] ?? null,
                'position_level' => $row['position_level'] ?? null,
                'position_title' => $row['position_title'] ?? null,
                'email' => $row['email'] ?? null,
                'mobile_no' => $row['mobile_no'] ?? null,
            ]);
        } catch (\Exception $e) {
            // Optional: log error or show message
            logger()->error('Import error: ' . $e->getMessage());
        }
    }
}

}

