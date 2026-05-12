<?php

namespace App\Exports;

use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class IntegrityProgramParticipantsExport implements FromCollection, WithHeadings
{
    public function collection()
    {
        // Return empty collection so only headers appear
        return new Collection([]);
    }

    public function headings(): array
    {
        return ['CID', 'Name', 'Gender', 'Grade', 'Member Since'];
    }
}
