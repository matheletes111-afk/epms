<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\SubMenu;
$subMenu = SubMenu::where('sub_menu_id', 13)->first();
echo $subMenu ? "Menu ID: " . $subMenu->menu_id : "Not found";
echo PHP_EOL;
