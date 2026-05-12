<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\IntegrityProgram;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IntegrityProgramController extends Controller
{
    public function index()
    {
        $integrityPrograms = IntegrityProgram::all();

        return Inertia::render('Admin/IntegrityPrograms/Index', [
            'integrityPrograms' => $integrityPrograms,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/IntegrityPrograms/Form', [
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'year' => 'nullable|string|max:100',
            'agency_type' => 'nullable|string',
            'agency_name' => 'nullable|string',
            'program_name' => 'nullable|string',
            'program_objective' => 'nullable|string',
            'program_description' => 'nullable|string',
            'program_duration' => 'nullable|string',
            'male_participants' => 'nullable|string',
            'female_participants' => 'nullable|string',
            'total_participants' => 'nullable|string',
        ]);

        IntegrityProgram::create($validated);

        return redirect()->route('integrity-programs.index')
                         ->with('success', 'Integrity program record created successfully.');
    }

    public function edit(IntegrityProgram $integrityProgram)
    {
        return Inertia::render('Admin/IntegrityPrograms/Form', [
            'program' => $integrityProgram,
            'authUserId' => auth()->id(),
        ]);
    }

    public function update(Request $request, IntegrityProgram $integrityProgram)
    {
        $validated = $request->validate([
            'year' => 'nullable|string|max:100',
            'agency_type' => 'nullable|string',
            'agency_name' => 'nullable|string',
            'program_name' => 'nullable|string',
            'program_objective' => 'nullable|string',
            'program_description' => 'nullable|string',
            'program_duration' => 'nullable|string',
            'male_participants' => 'nullable|string',
            'female_participants' => 'nullable|string',
            'total_participants' => 'nullable|string',
        ]);

        $integrityProgram->update($validated);

        return redirect()->route('integrity-programs.index')
                         ->with('success', 'Integrity program record updated successfully.');
    }

    public function destroy(IntegrityProgram $integrityProgram)
    {
        $integrityProgram->delete();

        return redirect()->route('integrity-programs.index')
                         ->with('success', 'Integrity program record deleted successfully.');
    }
}