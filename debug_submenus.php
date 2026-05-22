<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\SubMenu;
$subMenu = SubMenu::find(13);
if ($subMenu) {
    echo "Found SubMenu ID 13: " . $subMenu->sub_menu_label . PHP_EOL;
} else {
    echo "SubMenu ID 13 not found." . PHP_EOL;
}
echo "All available SubMenu IDs:" . PHP_EOL;
$allSubMenus = SubMenu::all();
foreach ($allSubMenus as $sm) {
    echo $sm->sub_menu_id . " ";
}
echo PHP_EOL;
