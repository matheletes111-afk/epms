<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Permission extends Model
{
    protected $table = 'permissions';
    protected $primaryKey = 'role_permission_id';
    public $timestamps = false;

    protected $fillable = [
        'role_id',
        'menu_id',
        'sub_menu_id',
        'permission_add',
        'permission_edit',
        'permission_view',
        'created_by',
        'created_on',
        'updated_by',
        'updated_on',
    ];

    protected $casts = [
        'created_on' => 'date',
        'updated_on' => 'date',
        'permission_add' => 'boolean',
        'permission_edit' => 'boolean',
        'permission_view' => 'boolean',
    ];

    // Relationships
    public function role()
    {
        return $this->belongsTo(Role::class, 'role_id', 'role_id');
    }

    public function menu()
    {
        return $this->belongsTo(Menu::class, 'menu_id', 'menu_id');
    }

    public function subMenu()
    {
        return $this->belongsTo(SubMenu::class, 'sub_menu_id', 'sub_menu_id');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }
}