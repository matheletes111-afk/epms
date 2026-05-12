<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CorruptionRiskManagementRecord;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CorruptionRiskManagementRecordController extends Controller
{
    public function index()
    {
        $records = CorruptionRiskManagementRecord::all();

        return Inertia::render('Admin/CorruptionRiskManagementRecords/Index', [
            'records' => $records,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/CorruptionRiskManagementRecords/Form');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:4',
            'agency' => 'required|string',
            'findings' => 'required|string',
            'remards' => 'nullable|string',
        ]);

        CorruptionRiskManagementRecord::create($validated);

        return redirect()->route('corruption-risk-management.index')
                         ->with('success', 'Record created successfully.');
    }

    public function edit(CorruptionRiskManagementRecord $record)
    {
        return Inertia::render('Admin/CorruptionRiskManagementRecords/Form', [
            'record' => $record,
        ]);
    }

    public function update(Request $request, CorruptionRiskManagementRecord $record)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:4',
            'agency' => 'required|string',
            'findings' => 'required|string',
            'remards' => 'nullable|string',
        ]);

        $record->update($validated);

        return redirect()->route('corruption-risk-management.index')
                         ->with('success', 'Record updated successfully.');
    }

    public function destroy(CorruptionRiskManagementRecord $record)
    {
        $record->delete();

        return redirect()->route('corruption-risk-management.index')
                         ->with('success', 'Record deleted successfully.');
    }
}