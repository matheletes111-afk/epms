<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CsoParticipant;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Validation\Rule;
use Maatwebsite\Excel\Facades\Excel;
use App\Imports\GenericParticipantsImport;
use Symfony\Component\HttpFoundation\StreamedResponse;
use App\Exports\CsoParticipantTemplateExport;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use App\Models\CsoManagement;
class CsoParticipantController extends Controller
{
    public function index()
    {
        $participants = CsoParticipant::latest()->get();

        return Inertia::render('Admin/CsoParticipant/Index', [
            'participants' => $participants
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/CsoParticipant/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'eid' => 'required|string',
            'cid' => 'required|string',
            'name' => 'required|string',
            'gender' => ['required', Rule::in(['M', 'F', 'O'])],
            'email' => 'nullable|email',
            'phone' => 'nullable|string',
        ]);

        CsoParticipant::create($request->all());

        return Redirect::route('admin.cso-participants.index')->with('success', 'CSO participant added!');
    }

    public function edit(CsoParticipant $cso_participant)
    {
        return Inertia::render('Admin/CsoParticipant/Edit', [
            'participant' => $cso_participant
        ]);
    }

    public function update(Request $request, CsoParticipant $cso_participant)
    {
        $request->validate([
            'eid' => 'required|string',
            'cid' => 'required|string',
            'name' => 'required|string',
            'gender' => ['required', Rule::in(['M', 'F', 'O'])],
            'email' => 'nullable|email',
            'phone' => 'nullable|string',
        ]);

        $cso_participant->update($request->all());

        return Redirect::route('admin.cso-participants.index')->with('success', 'Participant updated!');
    }

    public function destroy(CsoParticipant $cso_participant)
    {
        $cso_participant->delete();

        return Redirect::route('admin.cso-participants.index')->with('success', 'Participant deleted!');
    }

    public function import(Request $request)
    {
        $request->validate([
            'file' => 'required|mimes:xlsx,xls',
        ]);
        

        Excel::import(new GenericParticipantsImport(CsoParticipant::class, $request->cso_participants_id), $request->file('file'));


        return redirect()->back()->with('success', 'Excel imported successfully!');
    }

    //  New: Excel template download
        public function downloadTemplate(): BinaryFileResponse
        {
            return Excel::download(new CsoParticipantTemplateExport, 'cso_participants_template.xls');
        }

        public function getCsoParticipants($id)
        {
            $participants = CsoParticipant::where('cso_particpants_id',$id)->get();
            $cso_details = CsoManagement::where('id',$id)->first();
            // return $cso_details;
            return Inertia::render('Admin/CsoParticipant/Index', [
                'participants' => $participants,
                'cso_details' => $cso_details
            ]);
        }
}
