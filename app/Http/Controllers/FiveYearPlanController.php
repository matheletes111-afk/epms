<?php

namespace App\Http\Controllers;

use App\Models\FiveYearPlan;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;

class FiveYearPlanController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $plans = FiveYearPlan::all();
        return Inertia::render('Admin/FiveYearPlan', ['obj' => $plans]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/FiveYearPlanCreate', [
            'authUserId' => auth()->id(), // Pass authenticated user ID
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // $request->validate([
        //     'five_year_plan_name' => 'required|max:250',
        //     'start_date' => 'required|date',
        //     'end_date' => 'required|date|after_or_equal:start_date',
        // ]);

        // // Convert date format to YYYY-MM-DD before saving
        $request->validate([
            'five_year_plan_name' => 'required|max:250',
            'start_date' => 'required|date_format:Y-m-d',
            'end_date' => 'required|date_format:Y-m-d|after_or_equal:start_date',
        ]);

        FiveYearPlan::create($request->all());


        return redirect()->route('five-year-plans.index')
            ->with('success', 'Five Year Plan created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(FiveYearPlan $fiveYearPlan)
    {
        return view('five_year_plans.show', compact('fiveYearPlan'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(FiveYearPlan $fiveYearPlan)
    {
        return Inertia::render('Admin/FiveYearPlanCreate', [
            'authUserId' => auth()->id(),
            'fiveYearPlan' => $fiveYearPlan
        ]);
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, FiveYearPlan $fiveYearPlan)
    {
        $request->validate([
            'five_year_plan_name' => 'required|max:250',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
        ]);

        $fiveYearPlan->update([
            'five_year_plan_name' => $request->five_year_plan_name,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'remarks' => $request->remarks,
            'modified_by' => auth()->id(),
            'modified_on' => now(),
        ]);

        return redirect()->route('five-year-plans.index')
            ->with('success', 'Five Year Plan updated successfully.');
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(FiveYearPlan $fiveYearPlan)
    {
        $fiveYearPlan->delete();

        return redirect()->route('five-year-plans.index')
            ->with('success', 'Five Year Plan deleted successfully.');
    }
}
