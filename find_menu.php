<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Menu;
$menu = Menu::where('menu_label', 'Strategy Management')->first();
echo $menu ? "ID: " . $menu->menu_id : "Not found";
echo PHP_EOL;
