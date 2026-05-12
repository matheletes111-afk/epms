<?php

namespace App\Http\Controllers\Admin;

use App\Models\Agency;
use App\Models\CaseInvestigationReport;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Http\Controllers\Controller;

class CaseInvestigationReportController extends Controller
{
    public function index(Request $request)
    {
        $query = CaseInvestigationReport::with('agency');

        if ($request->filled('year')) {
            $query->where('year', $request->year);
        }

        if ($request->filled('agency_id')) {
            $query->where('agency_id', $request->agency_id);
        }

        $reports = $query->orderBy('year', 'desc')->get();
        $agencies = Agency::select('id', 'agency_name')->get();

        return Inertia::render('Admin/CaseInvestigationReports/Index', [
            'reports' => $reports,
            'agencies' => $agencies,
            'filters' => $request->only('year', 'agency_id'),
        ]);
    }

    public function create()
    {
        $agencies = Agency::select('id', 'agency_name')->get();

        return Inertia::render('Admin/CaseInvestigationReports/Form', [
            'report' => null,
            'agencies' => $agencies,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'agency_id' => 'required|exists:agencies,id',
            'year' => 'required|digits:4',
            'cases_investigated' => 'nullable',
            'individuals_implicated' => 'nullable',
            'individuals_convicted' => 'nullable',
            'restitutions_ordered' => 'nullable',
        ]);

        CaseInvestigationReport::create($data);

        return redirect()->route('case-investigation-reports.index')->with('success', 'Report created successfully.');
    }

    public function edit($id)
    {
        $report = CaseInvestigationReport::findOrFail($id);
        $agencies = Agency::select('id', 'agency_name')->get();

        return Inertia::render('Admin/CaseInvestigationReports/Form', [
            'report' => $report,
            'agencies' => $agencies,
        ]);
    }

    public function update(Request $request, $id)
    {
        $report = CaseInvestigationReport::findOrFail($id);

        $data = $request->validate([
            'agency_id' => 'required|exists:agencies,id',
            'year' => 'required|digits:4',
            'cases_investigated' => 'nullable',
            'individuals_implicated' => 'nullable',
            'individuals_convicted' => 'nullable',
            'restitutions_ordered' => 'nullable',
        ]);

        $report->update($data);

        return redirect()->route('case-investigation-reports.index')->with('success', 'Report updated successfully.');
    }

    public function destroy($id)
    {
        CaseInvestigationReport::findOrFail($id)->delete();

        return redirect()->route('case-investigation-reports.index')->with('success', 'Report deleted successfully.');
    }
}
