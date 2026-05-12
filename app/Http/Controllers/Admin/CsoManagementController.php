<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CsoManagement;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CsoManagementController extends Controller
{
     public function index()
    {
        $businessIntegrities = CsoManagement::all();

        return Inertia::render('Admin/CsoManagement/Index', [
            'businessIntegrities' => $businessIntegrities,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/CsoManagement/Form');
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

        CsoManagement::create($validated);

        return redirect()->route('cso-management.index')
                         ->with('success', 'Cso Management record created successfully.');
    }

    public function edit(CsoManagement $businessIntegrity)
    {
        return Inertia::render('Admin/CsoManagement/Form', [
            'businessIntegrity' => $businessIntegrity,
        ]);
    }

    public function update(Request $request, CsoManagement $businessIntegrity)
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

        return redirect()->route('cso-management.index')
                         ->with('success', 'Business integrity record updated successfully.');
    }

    public function destroy(CsoManagement $businessIntegrity)
    {
        $businessIntegrity->delete();

        return redirect()->route('cso-management.index')
                         ->with('success', 'Business integrity record deleted successfully.');
    }
}
