<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TrainingOfTrainers;
use App\Models\TrainingParticipant;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Imports\TrainingParticipantsImport;
use App\Exports\TrainingParticipantsExport;
use Maatwebsite\Excel\Facades\Excel;
use Illuminate\Support\Facades\Log;

class TrainingParticipantController extends Controller
{
    public function index(TrainingOfTrainers $training)
{
    $training->load('participants'); // 
    return Inertia::render('Admin/TrainingParticipants/Index', [
        'training' => $training,
        'participants' => $training->participants,
    ]);
}


    public function store(Request $request, TrainingOfTrainers $training)
    {
        $validated = $request->validate([
            'eid' => 'required|string',
            'cid' => 'required|string',
            'name' => 'required|string',
            'gender' => 'required|string',
            'position' => 'required|string',
            'email' => 'required|email',
            'mobile' => 'required|string',
        ]);

        $training->participants()->create($validated);

        return back()->with('success', 'Participant added successfully.');
    }

    public function destroy(TrainingParticipant $participant)
    {
        $participant->delete();

        return back()->with('success', 'Participant removed successfully.');
    }

    public function exportNew()
    {
        return Excel::download(new TrainingParticipantsExport, 'training_participants_template.xlsx');
    }

public function import(Request $request, TrainingOfTrainers $training)
{
    // return $request;
    $request->validate([
        'file' => 'required|file|mimes:xlsx,xls',
    ]);

    // Excel::import(new TrainingParticipantsImport($training->id), $request->file('file')->store('temp'));

    Excel::import(new TrainingParticipantsImport($training->id), $request->file('file'));

    return back()->with('success', 'Participants imported successfully.');
}


}
