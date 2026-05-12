<?php


namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromArray;
use Maatwebsite\Excel\Concerns\WithHeadings;

class ClubMembersParticipantTemplateExport implements FromArray, WithHeadings
{
    public function array(): array
    {
        return [[
            'CID001',
            'John Doe',
            'M',
            'Grade 5',
            '2024-06-15',
        ]];
    }

    public function headings(): array
    {
        return [
            'cid',
            'name',
            'gender (M/F/O)',
            'grade',
            'member_since (YYYY-MM-DD)',
        ];
    }
}
