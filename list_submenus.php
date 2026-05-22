<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\SubMenu;
$allSubMenus = SubMenu::all();
foreach ($allSubMenus as $sm) {
    if ($sm->sub_menu_id == 13) {
        echo "Found: ID " . $sm->sub_menu_id . ", Menu ID: " . $sm->menu_id;
    }
}
echo PHP_EOL;
