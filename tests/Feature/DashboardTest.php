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
}
