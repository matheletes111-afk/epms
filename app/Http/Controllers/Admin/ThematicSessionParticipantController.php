<?php

namespace App\Http\Controllers\Admin;

use App\Models\Participant;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Imports\ThematicParticipantsImport;
use App\Exports\ThematicParticipantsExport;
use Maatwebsite\Excel\Facades\Excel;
use Inertia\Inertia;

class ThematicSessionParticipantController extends Controller
{
    public function index($session)
    {
        // List only participants for this session
        $participants = Participant::where('session_id', $session)->get();

        return Inertia::render('Admin/ThematicSessions/Participants/Index', [
            'participants' => $participants,
            // keep prop names used in your React page
            'sessionId' => (int) $session,
            // TODO: pass actual thematic session id you are viewing
            'thematicSessionId' => 1,
        ]);
    }

    public function import(Request $request, $session, $thematicSession)
    {
        $request->validate([
            'file' => 'required|mimes:xlsx,xls,csv',
        ]);

        try {
            Excel::import(
                new ThematicParticipantsImport($session, $thematicSession),
                $request->file('file')
            );

            return back()->with('success', 'Participants imported successfully.');
        } catch (\Exception $e) {
            return back()->with('error', 'Import failed. Please check the Excel format. Error: ' . $e->getMessage());
        }
    }

    public function export($session)
    {
        return Excel::download(new ThematicParticipantsExport($session), 'participants.xlsx');
    }

    public function destroy($session, $thematicSession, Participant $participant)
    {
        //  Safety: ensure the participant belongs to this session + thematic session
        if ((int)$participant->session_id !== (int)$session ||
            (int)$participant->thematic_session_id !== (int)$thematicSession) {
            abort(404);
        }

        $participant->delete();

        return back()->with('success', 'Participant deleted successfully.');
    }
}
