<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Assessment;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\AssessmentsExport;

class AssessmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $assessments = Assessment::orderBy('assessment_year', 'desc')->get();
        return inertia('Admin/Assessments', [
            'assessments' => $assessments,
        ]);
    }
    public function exportindex()
    {
        $assessments = Assessment::orderBy('assessment_year', 'desc')->get();
        return inertia('Admin/AssessmentsExport', [
            'assessments' => $assessments,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return inertia('Admin/AssessmentCreate');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'assessment_year' => 'required|integer|min:2000|max:2100',
            'independence_status_no_indicators' => 'required|integer|min:0',
            'independence_status_high' => 'required|integer|min:0',
            'independence_status_moderate' => 'required|integer|min:0',
            'independence_status_low' => 'required|integer|min:0',
            'financial_resources_no_indicators' => 'required|integer|min:0',
            'financial_resources_high' => 'required|integer|min:0',
            'financial_resources_moderate' => 'required|integer|min:0',
            'financial_resources_low' => 'required|integer|min:0',
            'accountability_integrity_no_indicators' => 'required|integer|min:0',
            'accountability_integrity_high' => 'required|integer|min:0',
            'accountability_integrity_moderate' => 'required|integer|min:0',
            'accountability_integrity_low' => 'required|integer|min:0',
            'detection_investigation_no_indicators' => 'required|integer|min:0',
            'detection_investigation_high' => 'required|integer|min:0',
            'detection_investigation_moderate' => 'required|integer|min:0',
            'detection_investigation_low' => 'required|integer|min:0',
            'prevention_outreach_no_indicators' => 'required|integer|min:0',
            'prevention_outreach_high' => 'required|integer|min:0',
            'prevention_outreach_moderate' => 'required|integer|min:0',
            'prevention_outreach_low' => 'required|integer|min:0',
            'cooperation_relations_no_indicators' => 'required|integer|min:0',
            'cooperation_relations_high' => 'required|integer|min:0',
            'cooperation_relations_moderate' => 'required|integer|min:0',
            'cooperation_relations_low' => 'required|integer|min:0',
        ]);

        $validated['created_by'] = auth()->id();
        $validated['created_on'] = now();

        Assessment::create($validated);

        return redirect()->route('assessments.index')->with('success', 'Assessment created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Assessment $assessment)
    {
        return inertia('Admin/AssessmentShow', [
            'assessment' => $assessment,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Assessment $assessment)
    {
        return inertia('Admin/AssessmentCreate', [
            'assessment' => $assessment,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Assessment $assessment)
    {
        $validated = $request->validate([
            'assessment_year' => 'required|integer|min:2000|max:2100',
            'independence_status_no_indicators' => 'required|integer|min:0',
            'independence_status_high' => 'required|integer|min:0',
            'independence_status_moderate' => 'required|integer|min:0',
            'independence_status_low' => 'required|integer|min:0',
            'financial_resources_no_indicators' => 'required|integer|min:0',
            'financial_resources_high' => 'required|integer|min:0',
            'financial_resources_moderate' => 'required|integer|min:0',
            'financial_resources_low' => 'required|integer|min:0',
            'accountability_integrity_no_indicators' => 'required|integer|min:0',
            'accountability_integrity_high' => 'required|integer|min:0',
            'accountability_integrity_moderate' => 'required|integer|min:0',
            'accountability_integrity_low' => 'required|integer|min:0',
            'detection_investigation_no_indicators' => 'required|integer|min:0',
            'detection_investigation_high' => 'required|integer|min:0',
            'detection_investigation_moderate' => 'required|integer|min:0',
            'detection_investigation_low' => 'required|integer|min:0',
            'prevention_outreach_no_indicators' => 'required|integer|min:0',
            'prevention_outreach_high' => 'required|integer|min:0',
            'prevention_outreach_moderate' => 'required|integer|min:0',
            'prevention_outreach_low' => 'required|integer|min:0',
            'cooperation_relations_no_indicators' => 'required|integer|min:0',
            'cooperation_relations_high' => 'required|integer|min:0',
            'cooperation_relations_moderate' => 'required|integer|min:0',
            'cooperation_relations_low' => 'required|integer|min:0',
        ]);

        $validated['modified_by'] = auth()->id();
        $validated['modified_on'] = now();

        $assessment->update($validated);

        return redirect()->route('assessments.index')->with('success', 'Assessment updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Assessment $assessment)
    {
        $assessment->delete();
        return redirect()->route('assessments.index')->with('success', 'Assessment deleted successfully.');
    }

    public function export()
    {
        return Excel::download(new AssessmentsExport, 'assessments.xlsx');
    }
}