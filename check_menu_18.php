<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Menu;
$menu = Menu::find(18);
echo $menu ? "Menu 18 Found" : "Menu 18 Not Found";
echo PHP_EOL;

$exists = \Illuminate\Support\Facades\DB::table('menus')->where('menu_id', 18)->exists();
echo $exists ? "DB Check: Menu 18 Exists" : "DB Check: Menu 18 NOT FOUND";
echo PHP_EOL;
