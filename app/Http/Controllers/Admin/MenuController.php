<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Menu;
use Inertia\Inertia;

class MenuController extends Controller
{
    public function index()
    {
        $menus = Menu::latest()->get();

        return Inertia::render('Admin/Menus/Index', [
            'menus' => $menus
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Menus/Form', [
            'menu' => null,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'menu_label' => 'required|string|max:255',
        ]);

        Menu::create($request->only('menu_label'));

        return redirect()->route('menus.index')->with('success', 'Menu created successfully.');
    }

    public function edit(Menu $menu)
    {
        return Inertia::render('Admin/Menus/Form', [
            'menu' => $menu,
        ]);
    }

    public function update(Request $request, Menu $menu)
    {
        $request->validate([
            'menu_label' => 'required|string|max:255',
        ]);

        $menu->update($request->only('menu_label'));

        return redirect()->route('menus.index')->with('success', 'Menu updated successfully.');
    }

    public function destroy(Menu $menu)
    {
        $menu->delete();

        return redirect()->route('menus.index')->with('success', 'Menu deleted.');
    }
}