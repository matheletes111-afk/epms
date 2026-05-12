<?php
namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromArray;
use Maatwebsite\Excel\Concerns\WithHeadings;

class BusinessParticipantsExport implements FromArray, WithHeadings
{
    public function array(): array
    {
        // No data, only headings
        return [];
    }

    public function headings(): array
    {
        return ['Name', 'EID', 'CID', 'Gender', 'Email', 'Mobile No'];
    }
}
