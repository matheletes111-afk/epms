<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromArray;
use Maatwebsite\Excel\Concerns\WithHeadings;

class CsoParticipantTemplateExport implements FromArray, WithHeadings
{
    public function array(): array
    {
        // Sirf headers ke liye empty data
        return [];
    }

    public function headings(): array
    {
        // Exactly wohi columns jo import me required hain
        return [
            'eid',
            'cid',
            'name',
            'gender',
            'email',
            'phone'
        ];
    }
}
