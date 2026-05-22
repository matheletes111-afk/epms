<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Permission;
$roleId = 4;
$menusInPayload = [13, 17, 4, 18, 5, 6, 7, 8, 9, 10, 11, 12, 3, 23, 12, 24, 25, 26, 27, 28, 29, 2, 22, 14, 15, 30, 31, 32, 33, 34, 35, 36, 19, 27, 34, 35, 24, 23, 39, 41, 42, 45, 43, 44, 48, 47, 46, 10, 11, 3, 13];

foreach ($menusInPayload as $menuId) {
    $exists = \App\Models\Menu::where('menu_id', $menuId)->exists();
    if (!$exists) {
        echo "Menu ID " . $menuId . " does not exist!" . PHP_EOL;
    }
}
