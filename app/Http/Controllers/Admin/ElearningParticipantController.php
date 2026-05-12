<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\ElearningParticipant;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Imports\ElearningParticipantsImport;
use App\Exports\ElearningParticipantsExport;
use Maatwebsite\Excel\Facades\Excel;
use Illuminate\Support\Facades\Log;


class ElearningParticipantController extends Controller
{
    public function index(Course $course)
    {
        return Inertia::render('Admin/ElearningParticipants/Index', [
            'course' => $course,
            'participants' => $course->participants
        ]);
    }

    public function store(Request $request, Course $course)
    {
        $validated = $request->validate([
            'name' => 'required',
            'eid' => 'required',
            'cid' => 'required',
            'gender' => 'required',
            'type' => 'required',
            'agency' => 'required',
            'completion' => 'required',
            'email' => 'required|email',
            'phone' => 'required',
        ]);

        $course->participants()->create($validated);

        return back()->with('success', 'Participant added.');
    }

    public function destroy(ElearningParticipant $participant)
    {
        $participant->delete();

        return back()->with('success', 'Participant deleted.');
    }

    // Export template
public function export()
{
    return Excel::download(new ElearningParticipantsExport, 'elearning_participants_template.xlsx');
}

public function import(Request $request, Course $course)
{
    $request->validate([
        'file' => 'required|mimes:xlsx,xls'
    ]);

    // Remove this now:
    // dd($request->file('file'));

    Excel::import(new ElearningParticipantsImport($course->id), $request->file('file'));

    return back()->with('success', 'Participants imported successfully.');
}

}
