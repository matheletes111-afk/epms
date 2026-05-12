<?php


namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\InteractiveSessions;
use App\Models\InteractiveSessionParticipant;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Imports\InteractiveSessionParticipantImport;
use App\Exports\InteractiveSessionParticipantExport;
use Maatwebsite\Excel\Facades\Excel;


class InteractiveSessionParticipantController extends Controller
{
    public function index($sessionId)
    {
        $session = InteractiveSessions::with('participants')->findOrFail($sessionId);

        return Inertia::render('Admin/InteractiveSessions/Participants/Index', [
            'session' => $session,
            'participants' => $session->participants,
        ]);
    }

    public function create($sessionId)
    {
        return Inertia::render('Admin/InteractiveSessions/Participants/Form', [
            'sessionId' => $sessionId,
        ]);
    }

    public function store(Request $request, $sessionId)
    {
        $validated = $request->validate([
            'eid' => 'required|string',
            'cid' => 'required|string',
            'name' => 'required|string',
            'gender' => 'required|string',
            'position_level' => 'required|string',
            'position_title' => 'required|string',
            'email' => 'required|email',
            'mobile_no' => 'required|numeric',
        ]);

        $validated['interactive_session_id'] = $sessionId;

        InteractiveSessionParticipant::create($validated);

        return redirect()->route('interactive-sessions.participants.index', $sessionId)
                         ->with('success', 'Participant added successfully.');
    }

    public function destroy($sessionId, $id)
    {
        InteractiveSessionParticipant::where('interactive_session_id', $sessionId)
            ->where('id', $id)
            ->delete();

        return redirect()->route('interactive-sessions.participants.index', $sessionId)
                         ->with('success', 'Participant deleted successfully.');
    }



public function import(Request $request, $sessionId)
{   
    
    $request->validate([
        'file' => 'required|mimes:xlsx,xls',
    ]);


    Excel::import(new InteractiveSessionParticipantImport($sessionId), $request->file('file'));

    return back()->with('success', 'Participants imported successfully.');
}

public function export($sessionId)
{
    return Excel::download(new InteractiveSessionParticipantExport($sessionId), 'participants.xlsx');
}

}
