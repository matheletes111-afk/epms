<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\MediaIntegrity;
use App\Models\MediaParticipant;
use Inertia\Inertia;
use App\Imports\MediaParticipantsImport;
use Maatwebsite\Excel\Validators\ValidationException;
use App\Exports\MediaParticipantsExport;
use Maatwebsite\Excel\Facades\Excel;



class MediaParticipantController extends Controller
{
    public function index($mediaIntegrity)
{
    $participants = MediaParticipant::where('media_integrity_id',$mediaIntegrity)->get();

    return Inertia::render('Admin/MediaIntegrityParticipants/Index', [
        'mediaIntegrity' => $mediaIntegrity,
        'participants' => $participants,
    ]);
}

public function export($mediaIntegrityId)
{
    return Excel::download(new MediaParticipantsExport(), 'participants_template.xlsx');

}





public function import(Request $request, $id)
{
    try {
        Excel::import(new MediaParticipantsImport($id), $request->file('file'));
        return back()->with('success', 'Imported successfully');
    } catch (ValidationException $e) {
        $failures = $e->failures();
        \Log::error('Validation failed during import', ['failures' => $failures]);
        return back()->with('error', 'Import failed. Please check the Excel file format.');
    } catch (\Throwable $e) {
        \Log::error('Unexpected import error', ['message' => $e->getMessage()]);
        return back()->with('error', 'Something went wrong during import.');
    }
}

public function delete($id)
{
    MediaParticipant::where('id',$id)->delete();
    return back()->with('success', 'Data Deleted  successfully');
}


}
