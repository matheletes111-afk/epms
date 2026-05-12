<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\NationalIntegrityAssessment;
use Illuminate\Http\Request;
use Inertia\Inertia;
class NationalIntegrityAssessmentController extends Controller
{
    public function index()
    {
        $assessments = NationalIntegrityAssessment::all();

        return Inertia::render('Admin/NationalIntegrityAssessment/Index', [
            'assessments' => $assessments,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/NationalIntegrityAssessment/Form', [
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'series' => 'required|string',
            'Score' => 'required|string',
            'Level' => 'required|string',
            'Remarks' => 'nullable|string',
        ]);

        NationalIntegrityAssessment::create($validated);

        return redirect()->route('national-integrity-assessments.index')
                         ->with('success', 'National Integrity Assessment created successfully.');
    }

    public function edit(NationalIntegrityAssessment $nationalIntegrityAssessment)
    {
        return Inertia::render('Admin/NationalIntegrityAssessment/Form', [
            'assessment' => $nationalIntegrityAssessment,
            'authUserId' => auth()->id(),
        ]);
    }

    public function update(Request $request, NationalIntegrityAssessment $nationalIntegrityAssessment)
    {
        $validated = $request->validate([
            'series' => 'required|string',
            'Score' => 'required|string',
            'Level' => 'required|string',
            'Remarks' => 'nullable|string',
        ]);

        $nationalIntegrityAssessment->update($validated);

        return redirect()->route('national-integrity-assessments.index')
                         ->with('success', 'National Integrity Assessment updated successfully.');
    }

    public function destroy(NationalIntegrityAssessment $nationalIntegrityAssessment)
    {
        $nationalIntegrityAssessment->delete();

        return redirect()->route('national-integrity-assessments.index')
                         ->with('success', 'National Integrity Assessment deleted successfully.');
    }
}
