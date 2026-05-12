<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\IntegrityVettingReport;
use App\Models\Agency;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IntegrityVettingReportController extends Controller
{
    public function index(Request $request)
    {
        $year = $request->get('year');
        $agencyId = $request->get('agency_id');

        $reports = IntegrityVettingReport::with('agency')
            ->when($year, fn($q) => $q->where('year', $year))
            ->when($agencyId, fn($q) => $q->where('agency_id', $agencyId))
            ->orderBy('id', 'desc')
            ->get();

        $agencies = Agency::select('id', 'agency_name')->get();

        return Inertia::render('Admin/IntegrityVettingReports/Index', [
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

        return Inertia::render('Admin/IntegrityVettingReports/Form', [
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
            'ivr_issued' => 'nullable|string',
            'no_records_category' => 'nullable|string',
            'provisional_records_category' => 'nullable|string',
            'records_category' => 'nullable|string',
            'adverse_records_category' => 'nullable|string',
        ]);

        IntegrityVettingReport::create($validated);

        return redirect()->route('integrity-vetting-reports.index')
            ->with('success', 'Integrity Vetting Report added successfully.');
    }

    public function edit($id)
    {
        $report = IntegrityVettingReport::findOrFail($id);
        $agencies = Agency::select('id', 'agency_name')->get();

        return Inertia::render('Admin/IntegrityVettingReports/Form', [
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
            'ivr_issued' => 'nullable|string',
            'no_records_category' => 'nullable|string',
            'provisional_records_category' => 'nullable|string',
            'records_category' => 'nullable|string',
            'adverse_records_category' => 'nullable|string',
        ]);

        $report = IntegrityVettingReport::findOrFail($id);
        $report->update($validated);

        return redirect()->route('integrity-vetting-reports.index')
            ->with('success', 'Integrity Vetting Report updated successfully.');
    }

    public function destroy($id)
    {
        $report = IntegrityVettingReport::findOrFail($id);
        $report->delete();

        return redirect()->route('integrity-vetting-reports.index')
            ->with('success', 'Integrity Vetting Report deleted successfully.');
    }
}
