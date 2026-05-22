<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Menu;
$menu = Menu::find(18);
echo $menu ? "Exists: " . $menu->menu_label : "Does not exist";
echo PHP_EOL;
