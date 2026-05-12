<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SubMenu extends Model
{
    use HasFactory;

    protected $table = 'sub_menus';

    protected $primaryKey = 'sub_menu_id';

    protected $fillable = [
        'menu_id',
        'sub_menu_label',
    ];

    public $timestamps = true;

    // Relationship to Menu
    public function menu()
    {
        return $this->belongsTo(Menu::class, 'menu_id', 'menu_id');
    }

    public function permissions()
    {
        return $this->hasMany(Permission::class, 'sub_menu_id', 'sub_menu_id');
    }
}
