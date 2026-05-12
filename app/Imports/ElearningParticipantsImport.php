<?php

namespace App\Imports;

use App\Models\ElearningParticipant;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;

class ElearningParticipantsImport implements ToCollection
{
    protected $courseId;

    public function __construct($courseId)
    {
        $this->courseId = $courseId;
    }

    public function collection(Collection $rows)
    {
        // Skip the first row (headers)
        foreach ($rows->skip(1) as $row) {
            // Optional: Log to check data
            \Log::info('Importing row', $row->toArray());

            ElearningParticipant::create([
                'course_id' => $this->courseId,
                'name' => $row[0],
                'eid' => $row[1],
                'cid' => $row[2],
                'gender' => $row[3],
                'type' => $row[4],
                'agency' => $row[5],
                'completion' => $row[6],
                'email' => $row[7],
                'phone' => $row[8],
            ]);
        }
    }
}
