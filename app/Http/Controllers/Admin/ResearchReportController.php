<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ResearchReport;
use App\Models\Agency;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ResearchReportController extends Controller
{
    public function index()
    {
        $researchReports = ResearchReport::with('agency')->get();

        return Inertia::render('Admin/ResearchReports/Index', [
            'researchReports' => $researchReports,
        ]);
    }

    public function create()
    {
        $agencies = Agency::all();

        return Inertia::render('Admin/ResearchReports/Form', [
            'authUserId' => auth()->id(),
            'agencies' => $agencies,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:100',
            'agency_id' => 'required|exists:agencies,id',
            'title' => 'required|string|max:255',
            'issues' => 'required|string',
            'recommendation' => 'required|string',
        ]);

        ResearchReport::create($validated);

        return redirect()->route('research-reports.index')
                         ->with('success', 'Research report created successfully.');
    }

    public function edit(ResearchReport $researchReport)
    {
        $agencies = Agency::all();

        return Inertia::render('Admin/ResearchReports/Form', [
            'researchReport' => $researchReport->load('agency'),
            'authUserId' => auth()->id(),
            'agencies' => $agencies,
        ]);
    }

    public function update(Request $request, ResearchReport $researchReport)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:100',
            'agency_id' => 'required|exists:agencies,id',
            'title' => 'required|string|max:255',
            'issues' => 'required|string',
            'recommendation' => 'required|string',
        ]);

        $researchReport->update($validated);

        return redirect()->route('research-reports.index')
                         ->with('success', 'Research report updated successfully.');
    }

    public function destroy(ResearchReport $researchReport)
    {
        $researchReport->delete();

        return redirect()->route('research-reports.index')
                         ->with('success', 'Research report deleted successfully.');
    }
}