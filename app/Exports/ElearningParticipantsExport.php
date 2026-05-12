<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\WithHeadings;

class ElearningParticipantsExport implements WithHeadings
{
    public function headings(): array
    {
        return [
            'name',
            'eid',
            'cid',
            'gender',
            'type',
            'agency',
            'completion',
            'email',
            'phone'
        ];
    }
}

