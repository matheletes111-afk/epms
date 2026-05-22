<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Permission;
$permissions = Permission::limit(5)->get();
foreach ($permissions as $p) {
    echo "ID: " . $p->role_permission_id . ", Menu: " . $p->menu_id . ", SubMenu: " . $p->sub_menu_id . PHP_EOL;
}
