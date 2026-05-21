<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Designation extends Model
{
    use HasFactory;

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'tbl_designation';

    /**
     * The primary key for the model.
     *
     * @var string
     */
    protected $primaryKey = 'designation_id';

     // Disable automatic timestamp management
     public $timestamps = false;

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'designation_name',
        'designation_description',
        'is_active',
        'created_by',
        'created_on',
        'updated_by',
        'updated_on'
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array
     */
    protected $casts = [
        'created_on' => 'date',
        'updated_on' => 'date',
        'is_active' => 'boolean',
    ];

    protected static function booted(): void
    {
        static::addGlobalScope('active', function ($query) {
            $query->where('is_active', true);
        });
    }

    /**
     * Get the user who created this designation.
     */
    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /**
     * Get the user who last updated this designation.
     */
    public function updater()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }
}