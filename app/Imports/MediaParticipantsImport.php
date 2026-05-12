<?php

namespace App\Imports;

use App\Models\MediaParticipant;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class MediaParticipantsImport implements ToModel, WithHeadingRow
{
    protected $mediaIntegrityId;

    public function __construct($mediaIntegrityId)
    {
        $this->mediaIntegrityId = $mediaIntegrityId;
    }

    public function model(array $row)
    {
        // Optional: skip row if no name is present
        if (!isset($row['name'])) {
            return null;
        }

        return new MediaParticipant([
            'media_integrity_id' => $this->mediaIntegrityId,
            'name' => $row['name'] ?? null,
            'eid' => $row['eid'] ?? null,
            'cid' => $row['cid'] ?? null,
            'gender' => $row['gender'] ?? null,
            'email' => $row['email'] ?? null,
            'mobile_no' => $row['mobile_no'] ?? null,
        ]);
    }
}
