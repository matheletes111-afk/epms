<?php

namespace App\Exports;

use App\Models\Assessment;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithStyles;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;
use Maatwebsite\Excel\Concerns\WithTitle;

class AssessmentsExport implements FromCollection, WithHeadings, WithMapping, WithStyles, WithTitle
{
    protected $assessments;

    public function __construct()
    {
        $this->assessments = Assessment::orderBy('assessment_year', 'desc')->get();
    }

    public function collection()
    {
        return $this->assessments;
    }

    public function headings(): array
    {
        return [
            'ACA Strengthening Initiative Assessment',
            '',
            '',
            '',
            '',
            '',
            '',
            'Assessment Year',
            'Dimension',
            'No of Indicators',
            'High',
            'Moderate',
            'Low'
        ];
    }

    public function map($assessment): array
    {
        $dimensions = [
            [
                'name' => 'Independence & Status',
                'no_indicators' => $assessment->independence_status_no_indicators,
                'high' => $assessment->independence_status_high,
                'moderate' => $assessment->independence_status_moderate,
                'low' => $assessment->independence_status_low,
            ],
            [
                'name' => 'Financial & Human Resources',
                'no_indicators' => $assessment->financial_resources_no_indicators,
                'high' => $assessment->financial_resources_high,
                'moderate' => $assessment->financial_resources_moderate,
                'low' => $assessment->financial_resources_low,
            ],
            [
                'name' => 'Accountability & Integrity',
                'no_indicators' => $assessment->accountability_integrity_no_indicators,
                'high' => $assessment->accountability_integrity_high,
                'moderate' => $assessment->accountability_integrity_moderate,
                'low' => $assessment->accountability_integrity_low,
            ],
            [
                'name' => 'Detection, Investigation & Prosecution',
                'no_indicators' => $assessment->detection_investigation_no_indicators,
                'high' => $assessment->detection_investigation_high,
                'moderate' => $assessment->detection_investigation_moderate,
                'low' => $assessment->detection_investigation_low,
            ],
            [
                'name' => 'Prevention, Outreach and Education',
                'no_indicators' => $assessment->prevention_outreach_no_indicators,
                'high' => $assessment->prevention_outreach_high,
                'moderate' => $assessment->prevention_outreach_moderate,
                'low' => $assessment->prevention_outreach_low,
            ],
            [
                'name' => 'Cooperation & External Relations',
                'no_indicators' => $assessment->cooperation_relations_no_indicators,
                'high' => $assessment->cooperation_relations_high,
                'moderate' => $assessment->cooperation_relations_moderate,
                'low' => $assessment->cooperation_relations_low,
            ],
        ];

        $rows = [];
        
        // Add header row
        $rows[] = [
            'ACA Strengthening Initiative Assessment',
            '', '', '', '', '', '',
            'Assessment Year',
            'Dimension',
            'No of Indicators',
            'High',
            'Moderate',
            'Low'
        ];

        // Add empty row
        $rows[] = ['', '', '', '', '', '', '', '', '', '', '', '', ''];

        // Add assessment data rows
        foreach ($dimensions as $dimension) {
            $rows[] = [
                '', '', '', '', '', '', '',
                $assessment->assessment_year,
                $dimension['name'],
                $dimension['no_indicators'],
                $dimension['high'],
                $dimension['moderate'],
                $dimension['low']
            ];
        }

        // Add empty row between assessments
        $rows[] = ['', '', '', '', '', '', '', '', '', '', '', '', ''];

        return $rows;
    }

    public function styles(Worksheet $sheet)
    {
        // Merge cells for the main title
        $sheet->mergeCells('A1:G1');
        
        // Style the main title
        $sheet->getStyle('A1')->applyFromArray([
            'font' => [
                'bold' => true,
                'size' => 16,
            ],
            'alignment' => [
                'horizontal' => \PhpOffice\PhpSpreadsheet\Style\Alignment::HORIZONTAL_CENTER,
            ],
        ]);

        // Style the header row
        $sheet->getStyle('A3:M3')->applyFromArray([
            'font' => [
                'bold' => true,
            ],
            'fill' => [
                'fillType' => \PhpOffice\PhpSpreadsheet\Style\Fill::FILL_SOLID,
                'startColor' => [
                    'argb' => 'FFE0E0E0',
                ],
            ],
        ]);

        // Auto-size columns
        foreach (range('A', 'M') as $column) {
            $sheet->getColumnDimension($column)->setAutoSize(true);
        }

        return [
            1 => ['font' => ['bold' => true, 'size' => 16]],
            3 => ['font' => ['bold' => true]],
        ];
    }

    public function title(): string
    {
        return 'ACA Assessment Data';
    }
}