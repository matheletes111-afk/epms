<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\InteractiveSessions;
use Illuminate\Http\Request;
use Inertia\Inertia;

class InteractiveSessionController extends Controller
{
    public function index()
    {
        $sessions = InteractiveSessions::all();

        return Inertia::render('Admin/InteractiveSessions/Index', [
            'sessions' => $sessions,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/InteractiveSessions/Form');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:4',
            'start_date' => 'required|date',
            'end_date' => 'required|date',
            'agency_type' => 'required|string',
            'agency_name' => 'required|string',
            'target_group' => 'required|string',
            'no_of_males_participants' => 'required|integer|min:0',
            'no_of_female_participants' => 'required|integer|min:0',
            'remarks' => 'nullable|string',
        ]);

        InteractiveSessions::create($validated);

        return redirect()->route('interactive-sessions.index')
                         ->with('success', 'Interactive session created successfully.');
    }

    public function edit(InteractiveSessions $session)
    {
        return Inertia::render('Admin/InteractiveSessions/Form', [
            'session' => $session,
        ]);
    }

    public function update(Request $request, InteractiveSessions $session)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:4',
            'start_date' => 'required|date',
            'end_date' => 'required|date',
            'agency_type' => 'required|string',
            'agency_name' => 'required|string',
            'target_group' => 'required|string',
            'no_of_males_participants' => 'required|integer|min:0',
            'no_of_female_participants' => 'required|integer|min:0',
            'remarks' => 'nullable|string',
        ]);

        $session->update($validated);

        return redirect()->route('interactive-sessions.index')
                         ->with('success', 'Interactive session updated successfully.');
    }

    public function destroy(InteractiveSessions $session)
    {
        $session->delete();

        return redirect()->route('interactive-sessions.index')
                         ->with('success', 'Interactive session deleted successfully.');
    }


    
}