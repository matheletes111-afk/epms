<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithTitle;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class DepartmentBudgetUtilizationExport implements FromCollection, WithHeadings, WithTitle, WithStyles
{
    protected $utilizationData;

    public function __construct($utilizationData)
    {
        $this->utilizationData = $utilizationData;
    }

    public function collection()
    {
        return collect($this->utilizationData)->map(function ($item) {
            return [
                'SI. No.' => $item['sl_no'],
                'Department / Departmental Division' => $item['division_name'] 
                    ? $item['department_name'] . ' - ' . $item['division_name']
                    : $item['department_name'],
                'Current Budget' => $item['current_budget'],
                'Capital Budget' => $item['capital_budget'],
                'Total Budget' => $item['total_budget'],
                'Current Utilized' => $item['current_utilized'],
                'Capital Utilized' => $item['capital_utilized'],
                'Total Utilized' => $item['total_utilized'],
                'Budget Utilization %' => $item['utilization_percentage'] . '%'
            ];
        });
    }

    public function headings(): array
    {
        return [
            'SI. No.',
            'Department / Departmental Division',
            'Current Budget',
            'Capital Budget',
            'Total Budget',
            'Current Utilized',
            'Capital Utilized',
            'Total Utilized',
            'Budget Utilization %'
        ];
    }

    public function title(): string
    {
        return 'Department Budget Utilization';
    }

    public function styles(Worksheet $sheet)
    {
        return [
            // Style the first row as bold text
            1 => [
                'font' => ['bold' => true],
                'fill' => [
                    'fillType' => \PhpOffice\PhpSpreadsheet\Style\Fill::FILL_SOLID,
                    'startColor' => ['argb' => 'FFD9D9D9']
                ]
            ],
        ];
    }
}