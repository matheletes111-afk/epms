<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StrategyReview extends Model
{
    use HasFactory;

    protected $table = 'tbl_strategy_review';
    protected $primaryKey = 'strategy_review_id';
    protected $fillable = [
        'review_strategy_type',
        'kpi_id',
        'review_quarter',
        'review_half_year',
        'review_year',
        'review_status',
        'updated_by',
        'updated_on',
    ];

    // Relationships
    public function kpi()
    {
        return $this->belongsTo(Kpi::class, 'kpi_id');
    }

    public function updatedBy()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }
}
