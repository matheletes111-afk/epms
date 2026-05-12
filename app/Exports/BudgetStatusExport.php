<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithTitle;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class BudgetStatusExport implements FromCollection, WithHeadings, WithTitle, WithStyles
{
    protected $budgetStatus;

    public function __construct($budgetStatus)
    {
        $this->budgetStatus = $budgetStatus;
    }

    public function collection()
    {
        return collect($this->budgetStatus)->map(function ($item) {
            return [
                'Financial Year' => $item['financial_year'],
                'Current Budget' => $item['current_budget'],
                'Capital Budget' => $item['capital_budget'],
                'Total Budget' => $item['total_budget'],
                'Current Utilized' => $item['current_utilized'],
                'Capital Utilized' => $item['capital_utilized'],
                'Total Utilized' => $item['total_utilized'],
                'Utilization %' => $item['utilization_percentage'] . '%'
            ];
        });
    }

    public function headings(): array
    {
        return [
            'Financial Year',
            'Current Budget',
            'Capital Budget',
            'Total Budget',
            'Current Utilized',
            'Capital Utilized',
            'Total Utilized',
            'Utilization %'
        ];
    }

    public function title(): string
    {
        return 'Budget Status';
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