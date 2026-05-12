<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Subject;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SubjectController extends Controller
{
    public function index()
    {
        $subjects = Subject::all();

        return Inertia::render('Admin/Subjects/Index', [
            'subjects' => $subjects,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Subjects/Form', [
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'course_name' => 'required|string|max:255',
            'target_audience' => 'nullable|string',
            'level' => 'nullable|string',
        ]);

        Subject::create([
            'course_name' => $validated['course_name'],
            'target_audience' => $validated['target_audience'] ?? null,
            'level' => $validated['level'] ?? null,
            'created_by' => auth()->id(),
        ]);

        return redirect()->route('subjects.index')
                         ->with('success', 'Subject created successfully.');
    }

    public function edit(Subject $subject)
    {
        return Inertia::render('Admin/Subjects/Form', [
            'subject' => $subject,
            'authUserId' => auth()->id(),
        ]);
    }

    public function update(Request $request, Subject $subject)
    {
        $validated = $request->validate([
            'course_name' => 'required|string|max:255',
            'target_audience' => 'nullable|string',
            'level' => 'nullable|string',
        ]);

        $subject->update($validated);

        return redirect()->route('subjects.index')
                         ->with('success', 'Subject updated successfully.');
    }

    public function destroy(Subject $subject)
    {
        $subject->delete();

        return redirect()->route('subjects.index')
                         ->with('success', 'Subject deleted successfully.');
    }
}