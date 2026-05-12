<?php

namespace App\Exports;

use App\Models\InteractiveSessionParticipant;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class InteractiveSessionParticipantExport implements FromCollection, WithHeadings
{
    protected $interactiveSessionId;

    public function __construct($interactiveSessionId)
    {
        $this->interactiveSessionId = $interactiveSessionId;
    }

    public function collection()
    {
        return InteractiveSessionParticipant::where('interactive_session_id', $this->interactiveSessionId)
            ->get(['eid', 'cid', 'name', 'gender', 'position_level', 'position_title', 'email', 'mobile_no']);
    }

    public function headings(): array
    {
        return [
            'eid',
            'cid',
            'name',
            'gender',
            'position_level',
            'position_title',
            'email',
            'mobile_no',
        ];
    }
}
