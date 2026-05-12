<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\OIPImplementation;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OIPImplementationController extends Controller
{
    public function index()
    {
        $oipImplementations = OIPImplementation::all();

        return Inertia::render('Admin/OIPImplementations/Index', [
            'oipImplementations' => $oipImplementations,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/OIPImplementations/Form', [
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'year' => 'required|string',
            'agency_name' => 'required|string',
            'contact_email' => 'required|email',
            'contact_phone' => 'required|string',
            'score' => 'required|string',
            'rating' => 'required|string',
            'remarks' => 'nullable|string',
        ]);

        OIPImplementation::create($validated);

        return redirect()->route('oip-implementations.index')
                         ->with('success', 'OIP Implementation created successfully.');
    }

    public function edit(OIPImplementation $oipImplementation)
    {
        return Inertia::render('Admin/OIPImplementations/Form', [
            'implementation' => $oipImplementation,
            'authUserId' => auth()->id(),
        ]);
    }

    public function update(Request $request, OIPImplementation $oipImplementation)
    {
        $validated = $request->validate([
            'year' => 'required|string',
            'agency_name' => 'required|string',
            'contact_email' => 'required|email',
            'contact_phone' => 'required|string',
            'score' => 'required|string',
            'rating' => 'required|string',
            'remarks' => 'nullable|string',
        ]);

        $oipImplementation->update($validated);

        return redirect()->route('oip-implementations.index')
                         ->with('success', 'OIP Implementation updated successfully.');
    }

    public function destroy(OIPImplementation $oipImplementation)
    {
        $oipImplementation->delete();

        return redirect()->route('oip-implementations.index')
                         ->with('success', 'OIP Implementation deleted successfully.');
    }
}