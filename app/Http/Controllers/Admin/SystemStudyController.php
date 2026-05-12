<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SystemStudies;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SystemStudyController extends Controller
{
    public function index()
    {
        $systemStudies = SystemStudies::all();

        return Inertia::render('Admin/SystemStudies/Index', [
            'systemStudies' => $systemStudies,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/SystemStudies/Form', [
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'year' => 'required|string',
            'agency_name' => 'required|string',
            'system_study' => 'required|string',
            'objective' => 'required|string',
            'start_date' => 'required|date',
            'end_date' => 'nullable|date',
            'remarks' => 'nullable|string',
        ]);

        SystemStudies::create($validated);

        return redirect()->route('system-studies.index')
                         ->with('success', 'System study created successfully.');
    }

    public function edit(SystemStudies $systemStudy)
    {
        return Inertia::render('Admin/SystemStudies/Form', [
            'study' => $systemStudy,
            'authUserId' => auth()->id(),
        ]);
    }

    public function update(Request $request, SystemStudies $systemStudy)
    {
        $validated = $request->validate([
            'year' => 'required|string',
            'agency_name' => 'required|string',
            'system_study' => 'required|string',
            'objective' => 'required|string',
            'start_date' => 'required|date',
            'end_date' => 'nullable|date',
            'remarks' => 'nullable|string',
        ]);

        $systemStudy->update($validated);

        return redirect()->route('system-studies.index')
                         ->with('success', 'System study updated successfully.');
    }

    public function destroy(SystemStudies $systemStudy)
    {
        $systemStudy->delete();

        return redirect()->route('system-studies.index')
                         ->with('success', 'System study deleted successfully.');
    }
}