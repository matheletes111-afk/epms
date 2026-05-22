<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Permission;
$permission = Permission::where('sub_menu_id', 13)->first();
echo $permission ? "Permission found for sub_menu_id 13" : "No permission for sub_menu_id 13";
echo PHP_EOL;
