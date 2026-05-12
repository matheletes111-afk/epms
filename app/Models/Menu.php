<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;

use Illuminate\Database\Eloquent\Model;

class Menu extends Model
{
    use HasFactory;

    protected $table = 'menus'; // Table name

    protected $primaryKey = 'menu_id'; // Primary Key

    protected $fillable = [
        'menu_label',
    ];

    public function subMenus()
    {
        return $this->hasMany(SubMenu::class, 'menu_id', 'menu_id');
    }

    public function permissions()
    {
        return $this->hasMany(Permission::class, 'menu_id', 'menu_id');
    }

}
