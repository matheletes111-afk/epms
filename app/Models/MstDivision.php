<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MstDivision extends Model {
    use HasFactory;

    protected $table = 'mst_divisions';
    protected $primaryKey = 'division_id';
    public $timestamps = true;

    protected $fillable = [
        'department_id',
        'division_name',
        'phone_no',
        'email',
        'created_by',
        'created_on',
        'modified_by',
        'modified_on',
    ];

    public function department() {
        return $this->belongsTo(MstDepartment::class, 'department_id');
    }

    public function creator() {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function modifier() {
        return $this->belongsTo(User::class, 'modified_by');
    }
}

