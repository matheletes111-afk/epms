<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ComplaintsReport;
use App\Models\Agency;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ComplaintsReportController extends Controller
{
    public function index(Request $request)
    {
        $year = $request->get('year');
        $agencyId = $request->get('agency_id');

        $reports = ComplaintsReport::with('agency')
            ->when($year, fn($q) => $q->where('year', $year))
            ->when($agencyId, fn($q) => $q->where('agency_id', $agencyId))
            ->orderBy('id', 'desc')
            ->get();

        $agencies = Agency::select('id', 'agency_name')->get();

        return Inertia::render('Admin/ComplaintsReports/Index', [
            'reports' => $reports,
            'agencies' => $agencies,
            'filters' => [
                'year' => $year,
                'agency_id' => $agencyId,
            ],
        ]);
    }

    public function create()
    {
        $agencies = Agency::select('id', 'agency_name')->get();

        return Inertia::render('Admin/ComplaintsReports/Form', [
            'agencies' => $agencies,
            'report' => null,
            'isEdit' => false,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'agency_id' => 'required|integer',
            'year' => 'required|string',
            'complaints_received' => 'nullable|string',
            'qualified_for_investigation' => 'nullable|string',
            'information_enrichment' => 'nullable|string',
            'administrative_enquiry' => 'nullable|string',
            'share_for_action' => 'nullable|string',
            'information_gathering' => 'nullable|string',
        ]);

        ComplaintsReport::create($validated);

        return redirect()->route('complaints-reports.index')
            ->with('success', 'Complaints Report added successfully.');
    }

    public function edit($id)
    {
        $report = ComplaintsReport::findOrFail($id);
        $agencies = Agency::select('id', 'agency_name')->get();

        return Inertia::render('Admin/ComplaintsReports/Form', [
            'report' => $report,
            'agencies' => $agencies,
            'isEdit' => true,
        ]);
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'agency_id' => 'required|integer',
            'year' => 'required|string',
            'complaints_received' => 'nullable|string',
            'qualified_for_investigation' => 'nullable|string',
            'information_enrichment' => 'nullable|string',
            'administrative_enquiry' => 'nullable|string',
            'share_for_action' => 'nullable|string',
            'information_gathering' => 'nullable|string',
        ]);

        $report = ComplaintsReport::findOrFail($id);
        $report->update($validated);

        return redirect()->route('complaints-reports.index')
            ->with('success', 'Complaints Report updated successfully.');
    }

    public function destroy($id)
    {
        $report = ComplaintsReport::findOrFail($id);
        $report->delete();

        return redirect()->route('complaints-reports.index')
            ->with('success', 'Complaints Report deleted successfully.');
    }
}
