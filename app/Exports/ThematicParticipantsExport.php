<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromArray;
use Maatwebsite\Excel\Concerns\WithHeadings;

class ThematicParticipantsExport implements FromArray, WithHeadings
{
    public function array(): array
    {
        // Empty data, only headings will be exported
        return [];
    }

    public function headings(): array
    {
        return ['eid', 'cid', 'name', 'gender', 'position_level', 'position_title', 'email', 'mobile_no'];
    }
}
