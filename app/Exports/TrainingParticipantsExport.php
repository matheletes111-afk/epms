<?php
namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromArray;

class TrainingParticipantsExport implements FromArray
{
    public function array(): array
    {
        return [
            ['EID', 'CID', 'Name', 'Gender', 'Position Level','Position Title', 'Email', 'Mobile'],
        ];
    }
}
