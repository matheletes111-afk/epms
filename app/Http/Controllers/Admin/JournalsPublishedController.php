<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\JournalsPublished;
use Inertia\Inertia;

class JournalsPublishedController extends Controller
{
    public function index()
    {
        $journals = JournalsPublished::all();

        return Inertia::render('Admin/JournalsPublished/Index', [
            'journals' => $journals,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/JournalsPublished/Form', [
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:100',
            'journal_name' => 'required|string',
            'remarks' => 'required|string',
            'published_date' => 'required|date',
            'published_by' => 'required|string',
        ]);

        // $validated['created_by'] = auth()->id();
        $validated['published_date'] = now();

        JournalsPublished::create($validated);

        return redirect()->route('journals-published.index')
                         ->with('success', 'Journal published record created successfully.');
    }

    public function edit(JournalsPublished $journalsPublished)
    {
        return Inertia::render('Admin/JournalsPublished/Form', [
            'journal' => $journalsPublished,
            'authUserId' => auth()->id(),
        ]);
    }

    public function update(Request $request, JournalsPublished $journalsPublished)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:100',
            'journal_name' => 'required|string',
             'remarks' => 'required|string',
            'published_date' => 'required|date',
            'published_by' => 'required|string',
        ]);

        // $validated['modified_by'] = auth()->id();
        $validated['published_by'] = now();

        $journalsPublished->update($validated);

        return redirect()->route('journals-published.index')
                         ->with('success', 'Journal published record updated successfully.');
    }

    public function destroy(JournalsPublished $journalsPublished)
    {
        $journalsPublished->delete();

        return redirect()->route('journals-published.index')
                         ->with('success', 'Journal published record deleted successfully.');
    }
}