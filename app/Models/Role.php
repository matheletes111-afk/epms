<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Role extends Model
{
    protected $table = 'tbl_roles';
    protected $primaryKey = 'role_id';
    public $timestamps = false; // Disable automatic timestamps

    protected $fillable = [
        'role_name',
        'role_description',
        'created_by',
        'created_on'
    ];

    protected $casts = [
        'created_on' => 'date',
    ];

    /**
     * Get the user who created this role
     */
    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function permissions()
    {
        return $this->hasMany(Permission::class, 'role_id', 'role_id');
    }

}