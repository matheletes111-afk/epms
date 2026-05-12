<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SystemStudyReport;
use App\Models\Agency;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SystemStudyReportController extends Controller
{
    public function index(Request $request)
    {
        $query = SystemStudyReport::with('agency');

        if ($request->year) {
            $query->where('year', $request->year);
        }

        if ($request->agency_id) {
            $query->where('agency_id', $request->agency_id);
        }

        $reports = $query->latest()->get();

        // Fetch agencies with correct field
        $agencies = Agency::select('id', 'agency_name')->get();

        return Inertia::render('Admin/SystemStudyReports/Index', [
            'reports' => $reports,
            'agencies' => $agencies,
            'filters' => [
                'year' => $request->year,
                'agency_id' => $request->agency_id,
            ],
            'authUserId' => auth()->id(),
        ]);
    }

    public function create()
    {
        $agencies = Agency::select('id', 'agency_name')->get();

        return Inertia::render('Admin/SystemStudyReports/Form', [
            'agencies' => $agencies,
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'agency_id' => 'required|integer',
            'year' => 'required|string|max:10',
            'title' => 'required|string|max:255',
            'issues' => 'nullable|string',
            'recommendation' => 'nullable|string',
        ]);

        SystemStudyReport::create($validated);

        return redirect()->route('system-study-reports.index')
            ->with('success', 'System Study Report created successfully.');
    }

  public function edit(SystemStudyReport $systemStudyReport)
{
    $agencies = Agency::select('id', 'agency_name')->get();

    return Inertia::render('Admin/SystemStudyReports/Form', [
        'systemStudyReport' => $systemStudyReport, 
        'agencies' => $agencies,
        'authUserId' => auth()->id(),
    ]);
}


    public function update(Request $request, SystemStudyReport $systemStudyReport)
    {
        $validated = $request->validate([
            'agency_id' => 'required|integer',
            'year' => 'required|string|max:10',
            'title' => 'required|string|max:255',
            'issues' => 'nullable|string',
            'recommendation' => 'nullable|string',
        ]);

        $systemStudyReport->update($validated);

        return redirect()->route('system-study-reports.index')
            ->with('success', 'System Study Report updated successfully.');
    }

    public function destroy(SystemStudyReport $systemStudyReport)
    {
        $systemStudyReport->delete();

        return redirect()->route('system-study-reports.index')
            ->with('success', 'System Study Report deleted successfully.');
    }
}
