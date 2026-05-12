<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ScopingStudies;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ScopingStudiesController extends Controller
{
    public function index()
    {
        $scopingStudies = ScopingStudies::all();

        return Inertia::render('Admin/ScopingStudies/Index', [
            'scopingStudies' => $scopingStudies,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/ScopingStudies/Form', [
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:100',
            'study_name' => 'required|string',
            'study_scope' => 'required|string',
            'remarks' => 'nullable|string',
            'published_date' => 'required|date',
            'end_date' => 'nullable|date',
            'published_by' => 'required|string',
        ]);

        ScopingStudies::create($validated);

        return redirect()->route('scoping-studies.index')
                         ->with('success', 'Scoping study record created successfully.');
    }

    public function edit(ScopingStudies $scopingStudy)
    {
        return Inertia::render('Admin/ScopingStudies/Form', [
            'study' => $scopingStudy,
            'authUserId' => auth()->id(),
        ]);
    }

    public function update(Request $request, ScopingStudies $scopingStudy)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:100',
            'study_name' => 'required|string',
            'study_scope' => 'required|string',
            'remarks' => 'nullable|string',
            'published_date' => 'required|date',
            'end_date' => 'nullable|date',
            'published_by' => 'required|string',
        ]);

        $scopingStudy->update($validated);

        return redirect()->route('scoping-studies.index')
                         ->with('success', 'Scoping study record updated successfully.');
    }

    public function destroy(ScopingStudies $scopingStudy)
    {
        $scopingStudy->delete();

        return redirect()->route('scoping-studies.index')
                         ->with('success', 'Scoping study record deleted successfully.');
    }
}