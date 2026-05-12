<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ClubMembersParticipant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;
use App\Imports\GenericParticipantsImport;
use Symfony\Component\HttpFoundation\StreamedResponse;
use App\Exports\ClubMembersParticipantTemplateExport;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class ClubMembersParticipantController extends Controller
{
    public function index()
    {
        $participants = ClubMembersParticipant::latest()->get();

        return Inertia::render('Admin/ClubMembersParticipant/Index', [
            'participants' => $participants
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/ClubMembersParticipant/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'cid' => 'required|string',
            'name' => 'required|string',
            'gender' => ['required', Rule::in(['M', 'F', 'O'])],
            'grade' => 'required|string',
            'member_since' => 'required|date',
        ]);

        ClubMembersParticipant::create($request->all());

        return Redirect::route('admin.club-members-participants.index')->with('success', 'Participant added!');
    }

    public function edit(ClubMembersParticipant $club_members_participant)
    {
        return Inertia::render('Admin/ClubMembersParticipant/Edit', [
            'participant' => $club_members_participant
        ]);
    }

    public function update(Request $request, ClubMembersParticipant $club_members_participant)
    {
        $request->validate([
            'cid' => 'required|string',
            'name' => 'required|string',
            'gender' => ['required', Rule::in(['M', 'F', 'O'])],
            'grade' => 'required|string',
            'member_since' => 'required|date',
        ]);

        $club_members_participant->update($request->all());

        return Redirect::route('admin.club-members-participants.index')->with('success', 'Participant updated!');
    }

    public function destroy(ClubMembersParticipant $club_members_participant)
    {
        $club_members_participant->delete();

        return Redirect::route('admin.club-members-participants.index')->with('success', 'Participant deleted!');
    }

    public function import(Request $request)
    {
        $request->validate([
            'file' => 'required|mimes:xlsx,xls',
        ]);

        Excel::import(new GenericParticipantsImport(ClubMembersParticipant::class), $request->file('file'));

        return redirect()->route('admin.club-members-participants.index')->with('success', 'Excel imported successfully!');
    }

    

public function downloadTemplate(): BinaryFileResponse
{
    return Excel::download(new ClubMembersParticipantTemplateExport, 'club_members_participants_template.xls');
}

}
