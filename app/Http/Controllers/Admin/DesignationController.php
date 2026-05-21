<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Designation;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DesignationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $designations = Designation::withoutGlobalScopes()->with(['creator', 'updater'])->get();
        return Inertia::render('Admin/Designations/Index', [
            'designations' => $designations,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/Designations/Form', [
            'authUserId' => auth()->id(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'designation_name' => 'required|string|max:100',
            'designation_description' => 'nullable|string|max:500',
        ]);

        $validated['created_by'] = auth()->id();
        $validated['created_on'] = now();

        Designation::create($validated);

        return redirect()->route('designations.index')
            ->with('success', 'Designation created successfully.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Designation $designation)
    {
        return Inertia::render('Admin/Designations/Form', [
            'designation' => $designation,
            'authUserId' => auth()->id(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Designation $designation)
    {
        $validated = $request->validate([
            'designation_name' => 'required|string|max:100',
            'designation_description' => 'nullable|string|max:500',
        ]);

        $validated['updated_by'] = auth()->id();
        $validated['updated_on'] = now();

        $designation->update($validated);

        return redirect()->route('designations.index')
            ->with('success', 'Designation updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function toggleStatus(Designation $designation)
    {
        $designation->update([
            'is_active' => !$designation->is_active,
            'updated_by' => auth()->id(),
            'updated_on' => now(),
        ]);

        return redirect()->route('designations.index')
            ->with('success', 'Designation status updated successfully.');
    }
}