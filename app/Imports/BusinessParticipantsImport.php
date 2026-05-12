<?php
namespace App\Imports;

use App\Models\BusinessParticipant;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;

class BusinessParticipantsImport implements ToCollection
{
    protected $businessIntegrityId;

    public function __construct($businessIntegrityId)
    {
        $this->businessIntegrityId = $businessIntegrityId;
    }

    public function collection(Collection $rows)
    {
        foreach ($rows->skip(1) as $row) {
            BusinessParticipant::create([
                'business_integrity_id' => $this->businessIntegrityId,
                'name' => $row[0],
                'eid' => $row[1],
                'cid' => $row[2],
                'gender' => $row[3],
                'email' => $row[4],
                'mobile_no' => $row[5],
            ]);
        }
    }
}



