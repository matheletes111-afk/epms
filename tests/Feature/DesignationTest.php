<?php

namespace Tests\Feature;

use App\Models\Designation;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DesignationTest extends TestCase
{
    use RefreshDatabase;

    public function test_inactive_designations_are_not_shown_in_user_form_dropdowns()
    {
        // 1. Create an admin/user to authenticate
        $admin = User::factory()->create();

        // 2. Create an active and inactive designation
        $activeDesignation = Designation::create([
            'designation_name' => 'Active Officer',
            'designation_description' => 'An active role',
            'is_active' => true,
            'created_by' => $admin->id,
            'created_on' => now(),
        ]);

        $inactiveDesignation = Designation::create([
            'designation_name' => 'Inactive Clerk',
            'designation_description' => 'An inactive role',
            'is_active' => false,
            'created_by' => $admin->id,
            'created_on' => now(),
        ]);

        // 3. Act as the admin and request the user creation form
        $response = $this->actingAs($admin)->get(route('users.create'));

        // 4. Assert active is in the dropdown prop, inactive is not
        $response->assertStatus(200);

        $designations = $response->original->getData()['page']['props']['designations'];

        $this->assertTrue(collect($designations)->contains('designation_id', $activeDesignation->designation_id));
        $this->assertFalse(collect($designations)->contains('designation_id', $inactiveDesignation->designation_id));
    }

    public function test_all_designations_are_shown_in_designations_index_page()
    {
        $admin = User::factory()->create();

        $activeDesignation = Designation::create([
            'designation_name' => 'Active Officer',
            'designation_description' => 'An active role',
            'is_active' => true,
            'created_by' => $admin->id,
            'created_on' => now(),
        ]);

        $inactiveDesignation = Designation::create([
            'designation_name' => 'Inactive Clerk',
            'designation_description' => 'An inactive role',
            'is_active' => false,
            'created_by' => $admin->id,
            'created_on' => now(),
        ]);

        $response = $this->actingAs($admin)->get(route('designations.index'));

        $response->assertStatus(200);

        $designations = $response->original->getData()['page']['props']['designations'];

        $this->assertTrue(collect($designations)->contains('designation_id', $activeDesignation->designation_id));
        $this->assertTrue(collect($designations)->contains('designation_id', $inactiveDesignation->designation_id));
    }

    public function test_admin_can_toggle_inactive_designation_status()
    {
        $admin = User::factory()->create();

        $inactiveDesignation = Designation::create([
            'designation_name' => 'Inactive Clerk',
            'designation_description' => 'An inactive role',
            'is_active' => false,
            'created_by' => $admin->id,
            'created_on' => now(),
        ]);

        // Toggle status from inactive to active
        $response = $this->actingAs($admin)->post(route('designations.toggle-status', $inactiveDesignation->designation_id));

        $response->assertRedirect(route('designations.index'));
        $this->assertTrue($inactiveDesignation->refresh()->is_active);
    }
}
