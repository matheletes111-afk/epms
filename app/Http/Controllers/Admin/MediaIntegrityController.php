<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\MediaIntegrity;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MediaIntegrityController extends Controller
{
    public function index()
    {
        $mediaIntegrities = MediaIntegrity::all();

        return Inertia::render('Admin/MediaIntegrity/Index', [
            'mediaIntegrities' => $mediaIntegrities,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/MediaIntegrity/Form', [
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:4',
            'agency_type' => 'nullable|string|max:255',
            'agency_name' => 'nullable|string|max:255',
            'program_name' => 'nullable|string|max:255',
            'program_objective' => 'nullable|string',
            'program_description' => 'nullable|string',
            'program_duration' => 'nullable|string|max:255',
            'male_participants' => 'nullable|integer',
            'female_participants' => 'nullable|integer',
            'total_participants' => 'nullable|integer',
        ]);

        MediaIntegrity::create($validated);

        return redirect()->route('media-integrities.index')
                         ->with('success', 'Media integrity record created successfully.');
    }

    public function edit(MediaIntegrity $mediaIntegrity)
    {
        return Inertia::render('Admin/MediaIntegrity/Form', [
            'mediaIntegrity' => $mediaIntegrity,
            'authUserId' => auth()->id(),
        ]);
    }

    public function update(Request $request, MediaIntegrity $mediaIntegrity)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:4',
            'agency_type' => 'nullable|string|max:255',
            'agency_name' => 'nullable|string|max:255',
            'program_name' => 'nullable|string|max:255',
            'program_objective' => 'nullable|string',
            'program_description' => 'nullable|string',
            'program_duration' => 'nullable|string|max:255',
            'male_participants' => 'nullable|integer',
            'female_participants' => 'nullable|integer',
            'total_participants' => 'nullable|integer',
        ]);

        $mediaIntegrity->update($validated);

        return redirect()->route('media-integrities.index')
                         ->with('success', 'Media integrity record updated successfully.');
    }

    public function destroy(MediaIntegrity $mediaIntegrity)
    {
        $mediaIntegrity->delete();

        return redirect()->route('media-integrities.index')
                         ->with('success', 'Media integrity record deleted successfully.');
    }
}