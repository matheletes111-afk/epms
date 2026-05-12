<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromArray;
use Maatwebsite\Excel\Concerns\WithHeadings;

class MediaParticipantsExport implements FromArray, WithHeadings
{
    public function array(): array
    {
        return [
            ['','','','','',''],
        ];
    }

    public function headings(): array
    {
        return [
            'name',
            'eid',
            'cid',
            'gender',
            'email',
            'mobile_no',
        ];
    }
}
