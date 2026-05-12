<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CorruptionIndexDataSources;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CorruptionIndexDataSourceController extends Controller
{
    public function index()
    {
        $dataSources = CorruptionIndexDataSources::all();

        return Inertia::render('Admin/CorruptionIndexDataSources/Index', [
            'dataSources' => $dataSources,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/CorruptionIndexDataSources/Form');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'data_sources' => 'required|string',
            'score' => 'required|string',
            'remarks' => 'nullable|string',
        ]);

        CorruptionIndexDataSources::create($validated);

        return redirect()->route('corruption-index-data-sources.index')
                         ->with('success', 'Data source created successfully.');
    }

    public function edit(CorruptionIndexDataSources $corruptionIndexDataSource)
    {
        return Inertia::render('Admin/CorruptionIndexDataSources/Form', [
            'dataSource' => $corruptionIndexDataSource,
        ]);
    }

    public function update(Request $request, CorruptionIndexDataSources $corruptionIndexDataSource)
    {
        $validated = $request->validate([
            'data_sources' => 'required|string',
            'score' => 'required|string',
            'remarks' => 'nullable|string',
        ]);

        $corruptionIndexDataSource->update($validated);

        return redirect()->route('corruption-index-data-sources.index')
                         ->with('success', 'Data source updated successfully.');
    }

    public function destroy(CorruptionIndexDataSources $corruptionIndexDataSource)
    {
        $corruptionIndexDataSource->delete();

        return redirect()->route('corruption-index-data-sources.index')
                         ->with('success', 'Data source deleted successfully.');
    }
}