<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TrainingOfTrainers;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TrainingOfTrainersController extends Controller
{
    public function index()
    {
        $trainings = TrainingOfTrainers::all();

        return Inertia::render('Admin/TrainingOfTrainers/Index', [
            'trainings' => $trainings,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/TrainingOfTrainers/Form', [
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'year' => 'nullable|string|max:100',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date',
            'agency_type' => 'nullable|string',
            'agency_name' => 'nullable|string',
            'tag_group' => 'nullable|string',
            'no_of_male_participants' => 'nullable|string',
            'no_of_female_participants' => 'nullable|string',
            'remarks' => 'nullable|string',
        ]);

        TrainingOfTrainers::create($validated);

        return redirect()->route('training-of-trainers.index')
                         ->with('success', 'Training record created successfully.');
    }

    public function edit(TrainingOfTrainers $training)
    {
        return Inertia::render('Admin/TrainingOfTrainers/Form', [
            'training' => $training,
            'authUserId' => auth()->id(),
        ]);
    }

    public function update(Request $request, TrainingOfTrainers $training)
    {
        $validated = $request->validate([
            'year' => 'nullable|string|max:100',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date',
            'agency_type' => 'nullable|string',
            'agency_name' => 'nullable|string',
            'tag_group' => 'nullable|string',
            'no_of_male_participants' => 'nullable|string',
            'no_of_female_participants' => 'nullable|string',
            'remarks' => 'nullable|string',
        ]);

        $training->update($validated);

        return redirect()->route('training-of-trainers.index')
                         ->with('success', 'Training record updated successfully.');
    }

    public function destroy(TrainingOfTrainers $training)
    {
        $training->delete();

        return redirect()->route('training-of-trainers.index')
                         ->with('success', 'Training record deleted successfully.');
    }
}