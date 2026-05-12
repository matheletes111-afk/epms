<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CourseController extends Controller
{
    public function index()
    {
        $courses = Course::all();

        return Inertia::render('Admin/Courses/Index', [
            'courses' => $courses,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Courses/Form', [
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'course_name' => 'required|string',
            'course_objective' => 'required|string',
            'course_desc' => 'required|string',
            'course_duration' => 'required|string',
            'course_delivery_channel' => 'required|string',
        ]);

        Course::create($validated);

        return redirect()->route('courses.index')
                         ->with('success', 'Course created successfully.');
    }

    public function edit(Course $course)
    {
        return Inertia::render('Admin/Courses/Form', [
            'course' => $course,
            'authUserId' => auth()->id(),
        ]);
    }

    public function update(Request $request, Course $course)
    {
        $validated = $request->validate([
            'course_name' => 'required|string',
            'course_objective' => 'required|string',
            'course_desc' => 'required|string',
            'course_duration' => 'required|string',
            'course_delivery_channel' => 'required|string',
        ]);

        $course->update($validated);

        return redirect()->route('courses.index')
                         ->with('success', 'Course updated successfully.');
    }

    public function destroy(Course $course)
    {
        $course->delete();

        return redirect()->route('courses.index')
                         ->with('success', 'Course deleted successfully.');
    }
}