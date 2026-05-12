<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AssetDeclarationReport;
use App\Models\Agency;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AssetDeclarationReportController extends Controller
{
    public function index(Request $request)
    {
        $year = $request->get('year');
        $agencyId = $request->get('agency_id');

        $reports = AssetDeclarationReport::with('agency')
            ->when($year, fn($q) => $q->where('year', $year))
            ->when($agencyId, fn($q) => $q->where('agency_id', $agencyId))
            ->orderBy('id', 'desc')
            ->get();

        $agencies = Agency::select('id', 'agency_name')->get();

        return Inertia::render('Admin/AssetDeclarationReports/Index', [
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

        return Inertia::render('Admin/AssetDeclarationReports/Form', [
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
            'person_covered' => 'nullable|string',
            'declarants' => 'nullable|string',
            'late_declarants' => 'nullable|string',
            'non_declarants' => 'nullable|string',
            'compliance' => 'nullable|string',
        ]);

        AssetDeclarationReport::create($validated);

        return redirect()->route('asset-declaration-reports.index')
            ->with('success', 'Asset Declaration Report added successfully.');
    }

    public function edit($id)
    {
        $report = AssetDeclarationReport::findOrFail($id);
        $agencies = Agency::select('id', 'agency_name')->get();

        return Inertia::render('Admin/AssetDeclarationReports/Form', [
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
            'person_covered' => 'nullable|string',
            'declarants' => 'nullable|string',
            'late_declarants' => 'nullable|string',
            'non_declarants' => 'nullable|string',
            'compliance' => 'nullable|string',
        ]);

        $report = AssetDeclarationReport::findOrFail($id);
        $report->update($validated);

        return redirect()->route('asset-declaration-reports.index')
            ->with('success', 'Asset Declaration Report updated successfully.');
    }

    public function destroy($id)
    {
        $report = AssetDeclarationReport::findOrFail($id);
        $report->delete();

        return redirect()->route('asset-declaration-reports.index')
            ->with('success', 'Asset Declaration Report deleted successfully.');
    }
}
