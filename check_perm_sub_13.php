<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Permission;
$p = Permission::where('sub_menu_id', 13)->first();
if ($p) {
    echo "Permission found with sub_menu_id 13. ID: " . $p->role_permission_id . PHP_EOL;
} else {
    echo "No permission with sub_menu_id 13 found." . PHP_EOL;
}
