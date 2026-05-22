<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Menu;
$menu = Menu::where('menu_id', 18)->first();
echo $menu ? "Exists" : "Does not exist";
echo PHP_EOL;
