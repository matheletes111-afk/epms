<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\SubMenu;
$allSubMenus = SubMenu::all();
foreach ($allSubMenus as $sm) {
    echo "ID: " . $sm->sub_menu_id . ", Label: " . $sm->sub_menu_label . PHP_EOL;
}
