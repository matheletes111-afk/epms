<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StrategyReviewDetail extends Model
{
    use HasFactory;

    protected $table = 'tbl_strategy_review_details';
    protected $primaryKey = 'strategy_review_details_id';
    public $timestamps = false;

    protected $fillable = [
        'strategy_review_id',
        'strategy_kpi_id',
        'review_status',
        'reason',
        'achievement_value',
        'achievement_status',
        'strategy_kpi_history_id',
        'remarks',
        'updated_by',
        'updated_on'
    ];

    /**
     * Get the strategy review this detail belongs to
     */
    public function strategyReview()
    {
        return $this->belongsTo(StrategyReview::class, 'strategy_review_id', 'strategy_review_id');
    }

    /**
     * Get the strategy KPI this review is for
     */
    public function strategyKpi()
    {
        return $this->belongsTo(Kpi::class, 'strategy_kpi_id', 'id');
    }

    /**
     * Get the user who last updated this review
     */
    public function updatedBy()
    {
        return $this->belongsTo(User::class, 'updated_by', 'id');
    }
}