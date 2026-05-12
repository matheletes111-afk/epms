<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromArray;
use Maatwebsite\Excel\Concerns\WithHeadings;

class PerformancePlanExport implements FromArray, WithHeadings
{
    protected $data;

    public function __construct(array $data)
    {
        $this->data = $data;
    }

    public function array(): array
    {
        return $this->data;
    }

    public function headings(): array
    {
        return [
            'Objective',
            'Key Result',
            'KPI',
            'Baseline',
            'Target',
            'Outstanding',
            'Very Good',
            'Good',
            'Fair',
            'Current Budget',
            'Capital Budget',
            'Status'
        ];
    }
}

