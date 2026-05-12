<?php

namespace App\Http\Controllers\Admin;

use App\Models\IntegrityProgram;
use App\Models\IntegrityProgramParticipant;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Exports\IntegrityProgramParticipantsExport;
use App\Imports\IntegrityProgramParticipantsImport;
use Maatwebsite\Excel\Facades\Excel;
use Illuminate\Support\Facades\Redirect;


use Inertia\Inertia;

class IntegrityProgramParticipantController extends Controller
{
    public function index($programId)
    {
        $program = IntegrityProgram::with('participants')->findOrFail($programId);
        return Inertia::render('Admin/IntegrityProgramParticipants/Index', [
            'program' => $program,
            'participants' => $program->participants
        ]);
    }

    public function export($programId)
{
    $fileName = 'participants_program_' . $programId . '.xlsx';
    return Excel::download(new IntegrityProgramParticipantsExport($programId), $fileName);
}

public function import(Request $request, $programId)
{
    $request->validate([
        'file' => 'required|mimes:xlsx,xls'
    ]);

    Excel::import(new IntegrityProgramParticipantsImport($programId), $request->file('file'));

    return Redirect::back()->with('success', 'Data imported successfully.');
}

public function destroy($id)
{
    IntegrityProgramParticipant::findOrFail($id)->delete();
    return back()->with('success', 'Participant deleted successfully.');
}


}
