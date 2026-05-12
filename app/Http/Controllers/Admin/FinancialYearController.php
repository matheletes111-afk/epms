<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\MstFinancialYear;
use App\Models\FiveYearPlan;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FinancialYearController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $financialYears = MstFinancialYear::with(['fiveYearPlan', 'createdBy', 'modifiedBy'])->get();
        return Inertia::render('Admin/FinancialYears/Index', [
            'financialYears' => $financialYears,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $fiveYearPlans = FiveYearPlan::select('five_year_plan_id as id', 'five_year_plan_name')->get();
        return Inertia::render('Admin/FinancialYears/FinancialYearForm', [
            'fiveYearPlans' => $fiveYearPlans,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'five_year_plan_id' => 'required|exists:mst_five_year_plan,five_year_plan_id',
            'fiscal_year' => 'required|string|max:250',
            'start_date' => 'required|date',
            'end_date' => 'required|date',
            'remarks' => 'nullable|string|max:1000',
        ]);

        $validated['created_by'] = auth()->id();
        $validated['created_on'] = now();

        MstFinancialYear::create($validated);

        return redirect()->route('admin.financial-years.index')
            ->with('success', 'Financial year created successfully!');
    }

    /**
     * Display the specified resource.
     */
    public function show(MstFinancialYear $financialYear)
    {
        return Inertia::render('Admin/FinancialYears/Show', [
            'financialYear' => $financialYear->load(['fiveYearPlan', 'createdBy', 'modifiedBy']),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(MstFinancialYear $financialYear)
    {
        $fiveYearPlans = FiveYearPlan::select('five_year_plan_id as id', 'five_year_plan_name')->get();
        return Inertia::render('Admin/FinancialYears/FinancialYearForm', [
            'financialYear' => $financialYear,
            'fiveYearPlans' => $fiveYearPlans,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, MstFinancialYear $financialYear)
    {
        $validated = $request->validate([
            'five_year_plan_id' => 'required|exists:mst_five_year_plan,five_year_plan_id',
            'fiscal_year' => 'required|string|max:250',
            'start_date' => 'required|date',
            'end_date' => 'required|date',
            'remarks' => 'nullable|string|max:1000',
        ]);

        $validated['modified_by'] = auth()->id();
        $validated['modified_on'] = now();

        $financialYear->update($validated);

        return redirect()->route('admin.financial-years.index')
            ->with('success', 'Financial year updated successfully!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(MstFinancialYear $financialYear)
    {
        $financialYear->delete();
        return redirect()->route('admin.financial-years.index')
            ->with('success', 'Financial year deleted successfully!');
    }
}