<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BusinessIntegrity;

use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;
use App\Imports\BusinessParticipantsImport;
use App\Exports\BusinessParticipantsExport;
use App\Models\BusinessParticipant;
use Inertia\Inertia;

class BusinessParticipantController extends Controller
{
    public function index(BusinessIntegrity $businessIntegrity)
    {
        $participants = $businessIntegrity->participants; // assuming relationship defined

        return Inertia::render('Admin/BusinessParticipants/Index', [
            'participants' => $participants,
            'businessIntegrityId' => $businessIntegrity->id,
        ]);
    }

    public function import(Request $request, BusinessIntegrity $businessIntegrity)
    {
        $request->validate([
            'file' => 'required|mimes:xlsx,csv',
        ]);

        Excel::import(new BusinessParticipantsImport($businessIntegrity->id), $request->file('file'));

        return back()->with('success', 'Excel file imported successfully!');
    }

    public function export(BusinessIntegrity $businessIntegrity)
    {
        return Excel::download(new BusinessParticipantsExport($businessIntegrity->id), 'business_participants.xlsx');
    }

 // app/Http/Controllers/ProductController.php
public function destroy($id)
{
    
    $product = BusinessParticipant::findOrFail($id);
    $product->delete();

    return redirect()->back()->with('success', 'Product deleted successfully.');
}


}
