<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Menu;
$menus = Menu::all(['menu_id', 'menu_label']);
foreach ($menus as $m) {
    echo $m->menu_id . ': ' . $m->menu_label . PHP_EOL;
}
