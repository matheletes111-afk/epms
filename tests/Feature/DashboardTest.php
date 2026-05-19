<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\FiveYearPlan;
use App\Models\MstFinancialYear;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_are_redirected_to_the_login_page()
    {
        $this->get('/dashboard')->assertRedirect('/login');
    }

    public function test_authenticated_users_can_visit_the_dashboard()
    {
        $user = User::factory()->create();

        $plan = FiveYearPlan::create([
            'five_year_plan_name' => 'Test Plan',
            'start_date' => '2024-01-01',
            'end_date' => '2029-12-31',
            'created_by' => $user->id,
            'created_on' => now(),
        ]);

        MstFinancialYear::create([
            'five_year_plan_id' => $plan->five_year_plan_id,
            'fiscal_year' => '2024-2025',
            'start_date' => '2024-07-01',
            'end_date' => '2025-06-30',
            'created_by' => $user->id,
            'created_on' => now(),
        ]);

        $this->actingAs($user);

        $this->get('/dashboard')->assertOk();
    }

    public function test_performance_dashboard_automatically_preselects_defaults()
    {
        $user = User::factory()->create();

        $plan1 = FiveYearPlan::create([
            'five_year_plan_name' => 'Old Plan',
            'start_date' => '2019-01-01',
            'end_date' => '2023-12-31',
            'created_by' => $user->id,
            'created_on' => now(),
        ]);

        $plan2 = FiveYearPlan::create([
            'five_year_plan_name' => 'Latest Plan',
            'start_date' => '2024-01-01',
            'end_date' => '2029-12-31',
            'created_by' => $user->id,
            'created_on' => now(),
        ]);

        $fy = MstFinancialYear::create([
            'five_year_plan_id' => $plan2->five_year_plan_id,
            'fiscal_year' => '2024-2025',
            'start_date' => '2024-07-01',
            'end_date' => '2025-06-30',
            'created_by' => $user->id,
            'created_on' => now(),
        ]);

        $this->actingAs($user);

        $response = $this->get('/performance-dashboard');

        $response->assertOk();
        $response->assertInertia(fn ($page) => $page
            ->component('Admin/PerformanceKpis/PlanDashboard')
            ->where('filters.planId', (string)$plan2->five_year_plan_id)
            ->where('filters.fiscalYearId', (string)$fy->fiscal_year_id)
            ->where('hasFilters', true)
        );
    }
}
