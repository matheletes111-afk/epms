<?php

namespace App\Http\Controllers;

use App\Models\CorruptionIndexScore;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class CorruptionIndexScoreController extends Controller
{
    public function index()
    {
        $entries = CorruptionIndexScore::all();
        return Inertia::render('Admin/CorruptionIndexScore/Index', ['entries' => $entries]);
    }

    public function create()
    {
        return Inertia::render('Admin/CorruptionIndexScore/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'series' => 'required|integer',
            'score' => 'required|integer',
            'global_rank' => 'required|integer',
            'confidence_range' => 'required|integer',
            'regional_rank' => 'required|integer',
            'remarks' => 'nullable|string',
            'report' => 'nullable|file|mimes:pdf,doc,docx',
        ]);

        if ($request->hasFile('report')) {
            $validated['report'] = $request->file('report')->store('reports', 'public');
        }

        CorruptionIndexScore::create($validated);

        return redirect()->route('corruption-index.index')->with('success', 'Entry created.');
    }

    public function edit($id)
    {
        $entry = CorruptionIndexScore::findOrFail($id);
        return Inertia::render('Admin/CorruptionIndexScore/Edit', ['entry' => $entry]);
    }

    public function update(Request $request, $id)
    {
        $entry = CorruptionIndexScore::findOrFail($id);

        $validated = $request->validate([
            'series' => 'required|integer',
            'score' => 'required|integer',
            'global_rank' => 'required|integer',
            'confidence_range' => 'required|integer',
            'regional_rank' => 'required|integer',
            'remarks' => 'nullable|string',
            'report' => 'nullable|file|mimes:pdf,doc,docx',
        ]);

        if ($request->hasFile('report')) {
            if ($entry->report) {
                Storage::disk('public')->delete($entry->report);
            }
            $validated['report'] = $request->file('report')->store('reports', 'public');
        }

        $entry->update($validated);

        return redirect()->route('corruption-index.index')->with('success', 'Entry updated.');
    }

    public function destroy($id)
    {
        $entry = CorruptionIndexScore::findOrFail($id);

        if ($entry->report) {
            Storage::disk('public')->delete($entry->report);
        }

        $entry->delete();

        return redirect()->route('corruption-index.index')->with('success', 'Entry deleted.');
    }
}
