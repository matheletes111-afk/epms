<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BusinessIntegrity;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BusinessIntegrityController extends Controller
{
    public function index()
    {
        $businessIntegrities = BusinessIntegrity::all();

        return Inertia::render('Admin/BusinessIntegrity/Index', [
            'businessIntegrities' => $businessIntegrities,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/BusinessIntegrity/Form');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'year' => 'nullable|string|max:255',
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

        BusinessIntegrity::create($validated);

        return redirect()->route('business-integrities.index')
                         ->with('success', 'Business integrity record created successfully.');
    }

    public function edit(BusinessIntegrity $businessIntegrity)
    {
        return Inertia::render('Admin/BusinessIntegrity/Form', [
            'businessIntegrity' => $businessIntegrity,
        ]);
    }

    public function update(Request $request, BusinessIntegrity $businessIntegrity)
    {
        $validated = $request->validate([
            'year' => 'nullable|string|max:255',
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

        $businessIntegrity->update($validated);

        return redirect()->route('business-integrities.index')
                         ->with('success', 'Business integrity record updated successfully.');
    }

    public function destroy(BusinessIntegrity $businessIntegrity)
    {
        $businessIntegrity->delete();

        return redirect()->route('business-integrities.index')
                         ->with('success', 'Business integrity record deleted successfully.');
    }
}