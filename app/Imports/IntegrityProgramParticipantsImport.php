<?php

namespace App\Imports;

use App\Models\IntegrityProgramParticipant;
use Maatwebsite\Excel\Concerns\ToModel;

class IntegrityProgramParticipantsImport implements ToModel
{
    protected $programId;

    public function __construct($programId)
    {
        $this->programId = $programId;
    }

    public function model(array $row)
    {
        // Skip header row
        if ($row[0] === 'CID' || $row[0] === null) {
            return null;
        }

        return new IntegrityProgramParticipant([
            'integrity_program_id' => $this->programId,
            'cid'          => trim($row[0] ?? ''),
            'name'         => trim($row[1] ?? ''),
            'gender'       => trim($row[2] ?? ''),
            'grade'        => trim($row[3] ?? ''),
            'member_since' => $this->formatExcelDate($row[4] ?? null),
        ]);
    }

    private function formatExcelDate($value)
    {
        if (is_numeric($value)) {
            return \PhpOffice\PhpSpreadsheet\Shared\Date::excelToDateTimeObject($value);
        }
        return $value; // return as-is if not numeric
    }
}
