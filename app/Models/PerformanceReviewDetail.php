<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PerformanceReviewDetail extends Model
{
    use HasFactory;

    protected $table = 'performance_review_details';
    protected $primaryKey = 'performance_review_details_id';
    public $timestamps = false;

    protected $fillable = [
        'performance_review_id',
        'performance_kpi_id',
        'review_status',
        'reason',
        'achievement_value',
        'achievement_status',
        'capital_budget_utilized',
        'current_budget_utilized',
        'performance_kpi_history_id',
        'remarks',
        'review_approval_status',
        'review_approval_remarks',
        'mov_file_path',
        'updated_by',
        'updated_on',
        'approval_review_by',
        'approval_review_on'
    ];

    // Relationships
    public function performanceReview()
    {
        return $this->belongsTo(PerformanceReview::class, 'performance_review_id');
    }

    public function performanceKpi()
    {
        return $this->belongsTo(PerformanceKpi::class, 'performance_kpi_id', 'performance_kpis_id');
    }

    public function updatedByUser()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public function approvalReviewByUser()
    {
        return $this->belongsTo(User::class, 'approval_review_by');
    }
}
