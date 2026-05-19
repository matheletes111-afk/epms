<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'citizenship_id_no',
        'eid_no',
        'role_id',
        'designation_id',
        'department_id',
        'division_id',
        'is_active',
        'created_by',
        'updated_by'
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'created_on' => 'date',
            'updated_on' => 'datetime',
        ];
    }

   

    /**
     * Relationship with Role model
     */
    public function role()
    {
        return $this->belongsTo(Role::class, 'role_id');
    }

    /**
     * Relationship with Designation model
     */
    public function designation()
    {
        return $this->belongsTo(Designation::class, 'designation_id');
    }

    /**
     * Relationship with Department model
     */
    public function department()
    {
        return $this->belongsTo(MstDepartment::class, 'department_id');
    }

    /**
     * Relationship with Division model
     */
    public function division()
    {
        return $this->belongsTo(MstDivision::class, 'division_id');
    }

    /**
     * Relationship with creator (self-reference)
     */
    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /**
     * Relationship with updater (self-reference)
     */
    public function updater()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }
}