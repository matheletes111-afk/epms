<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Permission;
$permission = Permission::find(4);
if ($permission) {
    echo "Menu ID: " . $permission->menu_id . ", SubMenu ID: " . $permission->sub_menu_id;
} else {
    echo "Permission 4 not found.";
}
echo PHP_EOL;
