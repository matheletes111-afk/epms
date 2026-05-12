<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\PerformanceStatusScale;
use Inertia\Inertia;

class PerformanceStatusScaleController extends Controller
{
    public function index()
    {
        $scales = PerformanceStatusScale::all();

        return Inertia::render('Admin/PerformanceStatusScale/Index', [
            'scales' => $scales,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/PerformanceStatusScale/Form', [
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'start_value' => 'required|string|max:250',
            'end_value' => 'required|string|max:250',
            'scale_rating' => 'required|string',
            'remarks' => 'nullable|string|max:1000',
        ]);

        $validated['created_by'] = auth()->id();
        $validated['created_on'] = now();

        PerformanceStatusScale::create($validated);

        return redirect()->route('performance-status-scales.index')
                         ->with('success', 'Performance status scale created successfully.');
    }

    public function edit(PerformanceStatusScale $performanceStatusScale)
    {
        return Inertia::render('Admin/PerformanceStatusScale/Form', [
            'scale' => $performanceStatusScale,
            'authUserId' => auth()->id(),
        ]);
    }

    public function update(Request $request, PerformanceStatusScale $performanceStatusScale)
    {
        $validated = $request->validate([
            'start_value' => 'required|string|max:250',
            'end_value' => 'required|string|max:250',
            'scale_rating' => 'required|string',
            'remarks' => 'nullable|string|max:1000',
        ]);

        $validated['modified_by'] = auth()->id();
        $validated['modified_on'] = now()->format('d-m-Y');

        $performanceStatusScale->update($validated);

        return redirect()->route('performance-status-scales.index')
                         ->with('success', 'Performance status scale updated successfully.');
    }

    public function destroy(PerformanceStatusScale $performanceStatusScale)
    {
        $performanceStatusScale->delete();

        return redirect()->route('performance-status-scales.index')
                         ->with('success', 'Performance status scale deleted successfully.');
    }
}
