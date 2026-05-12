<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MstDepartment extends Model {
    use HasFactory;

    protected $table = 'mst_departments';
    protected $primaryKey = 'department_id';
    public $timestamps = true;

    protected $fillable = [
        'department_name',
        'phone_no',
        'email',
        'created_by',
        'created_on',
        'modified_by',
        'modified_on',
    ];

    public function divisions() {
        return $this->hasMany(MstDivision::class, 'department_id');
    }
    public function creator() {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function modifier() {
        return $this->belongsTo(User::class, 'modified_by');
    }
}

