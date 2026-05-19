<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Department;
use App\Models\Designation;
use App\Models\Division;
use App\Models\MstDepartment;
use App\Models\MstDivision;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $users = User::with(['role', 'designation', 'department', 'division', 'creator', 'updater'])->get();
        return Inertia::render('Admin/Users/Index', [
            'users' => $users,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/Users/Form', [
            'authUserId' => auth()->id(),
            'roles' => Role::all(),
            'designations' => Designation::all(),
            'departments' => MstDepartment::all(),
            'divisions' => MstDivision::all(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
            'citizenship_id_no' => 'nullable|string|max:50',
            'eid_no' => 'nullable|string|max:50',
            'role_id' => 'required|exists:tbl_roles,role_id',
            'designation_id' => 'nullable|exists:tbl_designation,designation_id',
            'department_id' => 'nullable|exists:mst_departments,department_id',
            'division_id' => 'nullable|exists:mst_divisions,division_id',
        ]);

        $validated['password'] = Hash::make($validated['password']);
        $validated['created_by'] = auth()->id();
        $validated['created_on'] = now();

        User::create($validated);

        return redirect()->route('users.index')
            ->with('success', 'User created successfully.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(User $user)
    {
        return Inertia::render('Admin/Users/Form', [
            'user' => $user,
            'authUserId' => auth()->id(),
            'roles' => Role::all(),
            'designations' => Designation::all(),
            'departments' => MstDepartment::all(),
            'divisions' => MstDivision::all(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, User $user)
    {
        $rules = [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $user->id,
            'citizenship_id_no' => 'nullable|string|max:50',
            'eid_no' => 'nullable|string|max:50',
            'role_id' => 'required|exists:tbl_roles,role_id',
            'designation_id' => 'nullable|exists:tbl_designation,designation_id',
            'department_id' => 'nullable|exists:mst_departments,department_id',
            'division_id' => 'nullable|exists:mst_divisions,division_id',
        ];

        if ($request->filled('password')) {
            $rules['password'] = 'string|min:8|confirmed';
        }

        $validated = $request->validate($rules);

        if ($request->filled('password')) {
            $validated['password'] = Hash::make($validated['password']);
        }

        $validated['updated_by'] = auth()->id();
        $validated['updated_on'] = now();

        $user->update($validated);

        return redirect()->route('users.index')
            ->with('success', 'User updated successfully.');
    }

    public function toggleStatus(User $user)
    {
        $user->update([
            'is_active' => !$user->is_active,
            'updated_by' => auth()->id(),
            'updated_on' => now(),
        ]);

        return redirect()->route('users.index')
            ->with('success', 'User status updated successfully.');
    }
}