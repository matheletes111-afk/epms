<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class PerformanceReview extends Model
{
    use HasFactory;

    protected $table = 'performance_reviews';
    protected $primaryKey = 'performance_review_id';
    public $timestamps = false;

    protected $fillable = [
        'performance_review_type',
        'performance_kpi_id',
        'review_quarter',
        'review_half_year',
        'review_year',
        'review_status',
        'updated_by',
        'updated_on'
    ];

    /**
     * Get the KPI associated with the review.
     */

    public function details()
    {
        return $this->hasMany(PerformanceReviewDetail::class, 'performance_review_id');
    }
    public function kpi()
    {
        return $this->belongsTo(PerformanceKpi::class, 'performance_kpi_id', 'performance_kpis_id');
    }

    /**
     * Get the user who updated the review.
     */
    public function updatedBy()
    {
        return $this->belongsTo(User::class, 'updated_by', 'id');
    }
}
