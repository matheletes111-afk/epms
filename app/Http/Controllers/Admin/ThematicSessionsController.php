<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ThematicSession;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ThematicSessionsController extends Controller
{
    public function index()
    {
        $thematicSessions = ThematicSession::all();

        return Inertia::render('Admin/ThematicSessions/Index', [
            'thematicSessions' => $thematicSessions,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/ThematicSessions/Form', [
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:100',
            'start_date' => 'required|date',
            'end_date' => 'required|date',
            'agency_type' => 'required|string',
            'agency_name' => 'required|string',
            'target_group' => 'required|string',
            'no_of_males_participants' => 'required|integer',
            'no_of_female_participants' => 'required|integer',
            'remarks' => 'nullable|string',
        ]);

        ThematicSession::create($validated);

        return redirect()->route('thematic-sessions.index')
                         ->with('success', 'Thematic session record created successfully.');
    }

    public function edit(ThematicSession $thematicSession)
    {
        return Inertia::render('Admin/ThematicSessions/Form', [
            'session' => $thematicSession,
            'authUserId' => auth()->id(),
        ]);
    }

    public function update(Request $request, ThematicSession $thematicSession)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:100',
            'start_date' => 'required|date',
            'end_date' => 'required|date',
            'agency_type' => 'required|string',
            'agency_name' => 'required|string',
            'target_group' => 'required|string',
            'no_of_males_participants' => 'required|integer',
            'no_of_female_participants' => 'required|integer',
            'remarks' => 'nullable|string',
        ]);

        $thematicSession->update($validated);

        return redirect()->route('thematic-sessions.index')
                         ->with('success', 'Thematic session record updated successfully.');
    }

    public function destroy(ThematicSession $thematicSession)
    {
        $thematicSession->delete();

        return redirect()->route('thematic-sessions.index')
                         ->with('success', 'Thematic session record deleted successfully.');
    }
}