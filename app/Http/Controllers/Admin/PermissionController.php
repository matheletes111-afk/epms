<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Permission;
use App\Models\Role;
use App\Models\Menu;
use App\Models\SubMenu;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PermissionController extends Controller
{
    public function index()
    {
        $permissions = Permission::with(['role', 'menu', 'subMenu'])->get();
        $roles = Role::select('role_id', 'role_name')->get();
        $arr = [];
        foreach ($roles as $role) {
            $hasPermission = Permission::where('role_id', $role->role_id)->first();

            if (!$hasPermission) {
                $arr[] = $role->role_id;
            }
        }
        // dd($arr);
        $rolesWithOutPermissions = Role::whereIn('role_id', $arr)->get();

        return Inertia::render('Admin/Permissions/Index', [
            'permissions' => $permissions,
            'rolesWithOutPermissions' => $rolesWithOutPermissions,
        ]);
    }


public function rolePermissionNew($id)
{
    return Inertia::render('Admin/Permissions/EditPermission', [
        'role' => Role::select('role_id', 'role_name')
            ->where('role_id', $id)
            ->first(),

        'roles' => Role::select('role_id', 'role_name')
            ->where('role_id', '!=', $id)
            ->get(),

        'menus' => Menu::with('subMenus:sub_menu_id,menu_id,sub_menu_label')
            ->select('menu_id', 'menu_label')
            ->get(),

        'existingPermissions' => Permission::where('role_id', $id)
            ->get(['menu_id', 'sub_menu_id']),
    ]);
}

public function bulkSave(Request $request)
{
    $validated = $request->validate([
        'role_id' => 'required|exists:tbl_roles,role_id',
        'permissions' => 'required|array',
        'permissions.*.menu_id' => 'required|exists:menus,menu_id',
        'permissions.*.sub_menu_id' => 'nullable', // ✅ allow null safely
    ]);

    // Clear existing permissions for the role
    Permission::where('role_id', $validated['role_id'])->delete();

    foreach ($validated['permissions'] as $perm) {
        Permission::create([
            'role_id' => $validated['role_id'],
            'menu_id' => $perm['menu_id'],
            'sub_menu_id' => $perm['sub_menu_id'] ?? null, // ✅ null safe
            'permission_view' => true,
            'permission_add' => true,
            'permission_edit' => true,
            'created_by' => auth()->id(),
            'created_on' => now(),
        ]);
    }

    return redirect()
        ->route('permissions.index')
        ->with('success', 'Permissions updated successfully.');
}



    public function create()
    {
       // dd(Menu::with('subMenus')->select('menu_id', 'menu_label')->get());
        return Inertia::render('Admin/Permissions/Form', [
            'roles' => Role::select('role_id', 'role_name')->get(),
            'menus' => Menu::with('subMenus')->select('menu_id', 'menu_label')->get(),
            'subMenus' => SubMenu::with('menu')->select('menu_id','sub_menu_id', 'sub_menu_label')->get(),
            'authUserId' => auth()->id(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'role_id' => 'required|exists:tbl_roles,role_id',
            'menu_id' => 'required|exists:menus,menu_id',
            'sub_menu_id' => 'nullable|exists:sub_menus,sub_menu_id',
            'permission_add' => 'boolean',
            'permission_edit' => 'boolean',
            'permission_view' => 'boolean',
        ]);
    
        // Check for existing permission
        $exists = Permission::where('role_id', $validated['role_id'])
            ->where('menu_id', $validated['menu_id'])
            ->where(function ($query) use ($validated) {
                if (isset($validated['sub_menu_id'])) {
                    $query->where('sub_menu_id', $validated['sub_menu_id']);
                } else {
                    $query->whereNull('sub_menu_id');
                }
            })
            ->exists();
    
        if ($exists) {
            return redirect()->back()->with('error', 'Permission already exists for this role, menu, and sub-menu.');
        }
    
        $validated['created_by'] = auth()->id();
        $validated['created_on'] = now();
    
        Permission::create($validated);
    
        return redirect()->route('permissions.index')->with('success', 'Permission created successfully.');
    }
    

    public function edit(Permission $permission)
    {
        return Inertia::render('Admin/Permissions/Form', [
            'permission' => $permission,
            'roles' => Role::select('role_id', 'role_name')->get(),
            'menus' => Menu::with('subMenus')->select('menu_id', 'menu_label')->get(),
            'subMenus' => SubMenu::with('menu')->select('menu_id','sub_menu_id', 'sub_menu_label')->get(),
            'authUserId' => auth()->id(),
        ]);
    }

    public function update(Request $request, Permission $permission)
    {
        $validated = $request->validate([
            'role_id' => 'required|exists:tbl_roles,role_id',
            'menu_id' => 'required|exists:menus,menu_id',
            'sub_menu_id' => 'nullable|exists:sub_menus,sub_menu_id',
            'permission_add' => 'boolean',
            'permission_edit' => 'boolean',
            'permission_view' => 'boolean',
        ]);

        $validated['updated_by'] = auth()->id();
        $validated['updated_on'] = now();

        $permission->update($validated);

        return redirect()->route('permissions.index')->with('success', 'Permission updated successfully.');
    }

    public function destroy(Permission $permission)
    {
        $permission->delete();

        return redirect()->route('permissions.index')->with('success', 'Permission deleted successfully.');
    }

    public function copyPermissions(Request $request)
    {
        $validated = $request->validate([
            'target_role_id' => 'required|exists:tbl_roles,role_id',
            'source_role_id' => 'required|exists:tbl_roles,role_id',
        ]);

        // Delete existing target permissions
        Permission::where('role_id', $validated['target_role_id'])->delete();

        // Get source permissions
        $sourcePermissions = Permission::where('role_id', $validated['source_role_id'])->get();

        foreach ($sourcePermissions as $perm) {
            Permission::create([
                'role_id' => $validated['target_role_id'],
                'menu_id' => $perm->menu_id,
                'sub_menu_id' => $perm->sub_menu_id,
                'permission_view' => $perm->permission_view,
                'permission_add' => $perm->permission_add,
                'permission_edit' => $perm->permission_edit,
                'created_by' => auth()->id(),
                'created_on' => now(),
            ]);
        }

        return redirect()->back()->with('success', 'Permissions copied successfully.');
    }
}
