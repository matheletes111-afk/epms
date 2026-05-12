<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\HRstrength;
use App\Models\MstDepartment;
use App\Models\MstFinancialYear;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HRstrengthcontroller extends Controller
{
    public function index()
    {
        $hrStrengths = HRstrength::with(['department', 'division','fiscalyear'])->get();

        return Inertia::render('Admin/HRStrengths/Index', [
            'hrStrengths' => $hrStrengths,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/HRStrengths/Form', [
            'authUserId' => auth()->id(),
            'departments' => MstDepartment::all(), 
            'fiscal_year' => MstFinancialYear::all()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'fiscal_year_id' => 'required',
            'department_id' => 'nullable|string',
            'division_id' => 'nullable|string',
            'female_count' => 'nullable|string',
            'male_count' => 'nullable|string',
            'total_count' => 'nullable|string',
        ]);
        HRstrength::create($validated);

        return redirect()->route('hr-strengths.index')
                         ->with('success', 'HR Strength record created successfully.');
    }

    public function edit(HRstrength $hrStrength)
    {
        return Inertia::render('Admin/HRStrengths/Form', [
            'hrStrength' => $hrStrength,
            'authUserId' => auth()->id(),
            'departments' => MstDepartment::all(), 
             'fiscal_year' => MstFinancialYear::all()
        ]);
    }

    public function update(Request $request, HRstrength $hrStrength)
    {
        $validated = $request->validate([
           'fiscal_year_id' => 'required',
            'department_id' => 'nullable|string',
            'division_id' => 'nullable|string',
            'female_count' => 'nullable|string',
            'male_count' => 'nullable|string',
            'total_count' => 'nullable|string',
        ]);

        $hrStrength->update($validated);

        return redirect()->route('hr-strengths.index')
                         ->with('success', 'HR Strength record updated successfully.');
    }

    public function destroy(HRstrength $hrStrength)
    {
        $hrStrength->delete();

        return redirect()->route('hr-strengths.index')
                         ->with('success', 'HR Strength record deleted successfully.');
    }
}