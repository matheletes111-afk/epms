<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Agency;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AgencyController extends Controller
{
    public function index()
    {
        $agencies = Agency::all();

        return Inertia::render('Admin/Agencies/Index', [
            'agencies' => $agencies,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Agencies/Form', [
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'agency_name' => 'required|string|max:255',
        ]);

        Agency::create($validated);

        return redirect()->route('agencies.index')
                         ->with('success', 'Agency created successfully.');
    }

    public function edit(Agency $agency)
    {
        return Inertia::render('Admin/Agencies/Form', [
            'agency' => $agency,
            'authUserId' => auth()->id(),
        ]);
    }

    public function update(Request $request, Agency $agency)
    {
        $validated = $request->validate([
            'agency_name' => 'required|string|max:255',
        ]);

        $agency->update($validated);

        return redirect()->route('agencies.index')
                         ->with('success', 'Agency updated successfully.');
    }

    public function destroy(Agency $agency)
    {
        $agency->delete();

        return redirect()->route('agencies.index')
                         ->with('success', 'Agency deleted successfully.');
    }
}