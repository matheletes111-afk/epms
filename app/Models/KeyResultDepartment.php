<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class KeyResultDepartment extends Model
{
   use HasFactory;

    protected $fillable = ['keyresult_id','department_id','weightage','remarks'];

}
