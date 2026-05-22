<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Permission;
$permission = Permission::where('sub_menu_id', 13)->first();
if ($permission) {
    echo "Found Permission ID: " . $permission->role_permission_id . PHP_EOL;
    echo "Deleting permission..." . PHP_EOL;
    $permission->delete();
    echo "Deleted." . PHP_EOL;
} else {
    echo "Permission not found." . PHP_EOL;
}
