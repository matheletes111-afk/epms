<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StrategyUpdate extends Model
{
    use HasFactory;

    protected $table = 'tbl_strategy_update';
    protected $primaryKey = 'strategic_kpi_update_id';
    protected $fillable = [
        'kpi_id',
        'achieved_value',
        'achieved_status',
        'update_remarks',
        'updated_by',
        'updated_on',
    ];

    // Relationships
    public function kpi()
    {
        return $this->belongsTo(Kpi::class, 'kpi_id');
    }

    public function status()
    {
        return $this->belongsTo(AchieveStatus::class, 'achieved_status');
    }

    public function updatedBy()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

  
}
