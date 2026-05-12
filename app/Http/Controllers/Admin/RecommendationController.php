<?php

// app/Http/Controllers/Admin/RecommendationController.php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Recommendation;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RecommendationController extends Controller
{
    public function index()
    {
        $recommendations = Recommendation::latest()->get();
        return Inertia::render('Admin/Recommendation/Index', [
            'recommendations' => $recommendations
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Recommendation/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'observation' => 'required|string',
            'recommendation' => 'required|string',
            'systemic_changes' => 'required|string',
            'changes_implementation_deadline' => 'required|string',
        ]);

        Recommendation::create($request->all());

        return redirect()->route('admin.recommendations.index')->with('success', 'Recommendation created!');
    }

    public function edit(Recommendation $recommendation)
    {
        return Inertia::render('Admin/Recommendation/Edit', [
            'recommendation' => $recommendation
        ]);
    }

    public function update(Request $request, Recommendation $recommendation)
    {
        $request->validate([
            'observation' => 'required|string',
            'recommendation' => 'required|string',
            'systemic_changes' => 'required|string',
            'changes_implementation_deadline' => 'required|string',
        ]);

        $recommendation->update($request->all());

        return redirect()->route('admin.recommendations.index')->with('success', 'Recommendation updated!');
    }

    public function destroy(Recommendation $recommendation)
    {
        $recommendation->delete();
        return redirect()->route('admin.recommendations.index')->with('success', 'Recommendation deleted!');
    }

    // Show the complaince form
public function complainceForm(Recommendation $recommendation)
{
    return Inertia::render('Admin/Recommendation/Complaince', [
        'recommendation' => $recommendation,
    ]);
}

// Update only complaince and remarks
public function updateComplaince(Request $request, Recommendation $recommendation)
{
    $request->validate([
        'complaince' => 'nullable|string',
        'remarks' => 'nullable|string',
    ]);

    $recommendation->update([
        'complaince' => $request->complaince,
        'remarks' => $request->remarks,
    ]);

    return redirect()->route('admin.recommendations.index')->with('success', 'Complaince updated!');
}

// ... rest of the controller code

public function changesForm(Recommendation $recommendation)
{
    return Inertia::render('Admin/Recommendation/Changes', [
        'recommendation' => $recommendation,
    ]);
}

public function updateChanges(Request $request, Recommendation $recommendation)
{
    $request->validate([
        'no_of_changes_implemented' => 'nullable|string',
        'systemic_changes' => 'nullable|string',
    ]);

    $recommendation->update([
        'no_of_changes_implemented' => $request->no_of_changes_implemented,
        'systemic_changes' => $request->systemic_changes,
    ]);

    return redirect()->route('admin.recommendations.index')->with('success', 'Changes updated!');
}


}

