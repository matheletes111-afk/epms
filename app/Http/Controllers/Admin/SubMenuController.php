<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SubMenu;
use App\Models\Menu;
use Illuminate\Http\Request;

class SubMenuController extends Controller
{
    // Constructor to ensure user is authenticated
    // public function __construct()
    // {
    //     $this->middleware('auth');
    // }

    // Display a listing of the submenus
    public function index()
    {
        $submenus = SubMenu::with('menu')->get(); // Eager load the related menu
        return inertia('Admin/SubMenus/Index', [
            'submenus' => $submenus
        ]);
    }

    // Show the form for creating a new submenu
    public function create()
    {
        $menus = Menu::all(); // Get all menus for the dropdown
        return inertia('Admin/SubMenus/Form', [
            'menus' => $menus
        ]);
    }

    // Store a newly created submenu in the database
    public function store(Request $request)
    {
        $request->validate([
            'sub_menu_label' => 'required|string|max:100',
            'menu_id' => 'required|exists:menus,menu_id', // Ensure the menu_id exists in menus table
        ]);

        SubMenu::create([
            'menu_id' => $request->menu_id,
            'sub_menu_label' => $request->sub_menu_label,
            'created_by' => auth()->id(), // Store the authenticated user ID
        ]);

        return redirect()->route('submenus.index');
    }

    // Show the form for editing the specified submenu
    public function edit($id)
    {
        $submenu = SubMenu::findOrFail($id);
        $menus = Menu::all(); // Get all menus for the dropdown
        return inertia('Admin/SubMenus/Form', [
            'submenu' => $submenu,
            'menus' => $menus
        ]);
    }

    // Update the specified submenu in the database
    public function update(Request $request, $id)
    {
        $request->validate([
            'sub_menu_label' => 'required|string|max:100',
            'menu_id' => 'required|exists:menus,menu_id',
        ]);

        $submenu = SubMenu::findOrFail($id);
        $submenu->update([
            'menu_id' => $request->menu_id,
            'sub_menu_label' => $request->sub_menu_label,
            'created_by' => auth()->id(), // Update with the authenticated user ID
        ]);

        return redirect()->route('submenus.index');
    }

    // Remove the specified submenu from the database
    public function destroy($id)
    {
        $submenu = SubMenu::findOrFail($id);
        $submenu->delete();

        return redirect()->route('submenus.index');
    }
}