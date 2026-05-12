<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ScopingStudyReport;
use App\Models\Agency;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ScopingStudyReportController extends Controller
{
    public function index(Request $request)
    {
        $query = ScopingStudyReport::with('agency');

        if ($request->filled('year')) {
            $query->where('year', $request->year);
        }

        if ($request->filled('agency_id')) {
            $query->where('agency_id', $request->agency_id);
        }

        $reports = $query->latest()->get();

        $agencies = Agency::select('id', 'agency_name')->get();

        return Inertia::render('Admin/ScopingStudyReports/Index', [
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

        return Inertia::render('Admin/ScopingStudyReports/Form', [
            'agencies' => $agencies,
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'agency_id' => 'required|integer|exists:agencies,id',
            'year' => 'required|string|max:10',
            'study_name' => 'required|string|max:255',
            'study_description' => 'nullable|string',
            'completion_date' => 'nullable|date',
        ]);

        ScopingStudyReport::create($validated);

        return redirect()->route('scoping-study-reports.index')
            ->with('success', 'Scoping study report created successfully.');
    }

    public function edit(ScopingStudyReport $scopingStudyReport)
    {
        $agencies = Agency::select('id', 'agency_name')->get();

        return Inertia::render('Admin/ScopingStudyReports/Form', [
            'report' => $scopingStudyReport, // matches form prop
            'agencies' => $agencies,
            'authUserId' => auth()->id(),
        ]);
    }

    public function update(Request $request, ScopingStudyReport $scopingStudyReport)
    {
        $validated = $request->validate([
            'agency_id' => 'required|integer|exists:agencies,id',
            'year' => 'required|string|max:10',
            'study_name' => 'required|string|max:255',
            'study_description' => 'nullable|string',
            'completion_date' => 'nullable|date',
        ]);

        $scopingStudyReport->update($validated);

        return redirect()->route('scoping-study-reports.index')
            ->with('success', 'Scoping study report updated successfully.');
    }

    public function destroy(ScopingStudyReport $scopingStudyReport)
    {
        $scopingStudyReport->delete();

        return redirect()->route('scoping-study-reports.index')
            ->with('success', 'Scoping study report deleted successfully.');
    }
}
