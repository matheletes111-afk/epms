<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Permission;
$p = Permission::find(1429);
if ($p) {
    echo "Permission 1429: Menu ID " . $p->menu_id . ", SubMenu ID " . $p->sub_menu_id . PHP_EOL;
}
