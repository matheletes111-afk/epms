<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Permission;
$permission = Permission::where('sub_menu_id', 13)->first();
echo "Role ID: " . $permission->role_id . ", Menu ID: " . $permission->menu_id . ", SubMenu ID: " . $permission->sub_menu_id;
echo PHP_EOL;
