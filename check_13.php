<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\SubMenu;
$subMenu = SubMenu::find(13);
echo $subMenu ? "Found: " . $subMenu->sub_menu_label : "Not found";
echo PHP_EOL;
