<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\MstDivision;
use App\Models\MstDepartment;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DivisionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $divisions = MstDivision::with('department')->get(); // Fetch divisions with department details
        return Inertia::render('Admin/Divisions', [
            'divisions' => $divisions,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $departments = MstDepartment::all(); // Fetch all departments for the dropdown
        return Inertia::render('Admin/DivisionCreate', [
            'departments' => $departments,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'department_id' => 'required|integer|exists:mst_departments,department_id',
            'division_name' => 'required|string|max:255',
            'phone_no' => 'required|string|max:20',
            'email' => 'required|email|max:255'
        ]);

        $validated['created_by'] = auth()->id();
        $validated['created_on'] = now();

        MstDivision::create($validated);

        return redirect()->route('admin.divisions.index')->with('success', 'Division created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(MstDivision $division)
    {
        return Inertia::render('Admin/Divisions/Show', [
            'division' => $division->load('department', 'creator', 'modifier'),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(MstDivision $division)
    {
        $departments = MstDepartment::all(); // Fetch all departments for the dropdown
        return Inertia::render('Admin/DivisionCreate', [
            'division' => $division,
            'departments' => $departments,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, MstDivision $division)
    {
        $validated = $request->validate([
            'department_id' => 'required|integer|exists:mst_departments,department_id',
            'division_name' => 'required|string|max:255',
            'phone_no' => 'required|string|max:20',
            'email' => 'required|email|max:255',
        ]);
    
        // Add system-controlled fields
        $validated['modified_by'] = auth()->id();
        $validated['modified_on'] = now();
    
        $division->update($validated);
    
        return redirect()->route('admin.divisions.index')
            ->with('success', 'Division updated successfully.');
    }
    

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(MstDivision $division)
    {
        $division->delete();
        return redirect()->route('admin.divisions.index')->with('success', 'Division deleted successfully.');
    }
}