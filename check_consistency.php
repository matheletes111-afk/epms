<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\SubMenu;
$sm = SubMenu::where('sub_menu_id', 13)->first();
echo $sm ? "Submenu 13 exists" : "Submenu 13 DOES NOT exist";
echo PHP_EOL;

use App\Models\Permission;
$p = Permission::where('sub_menu_id', 13)->first();
echo $p ? "Permission 1429 has sub_menu_id 13" : "No permission with sub_menu_id 13";
echo PHP_EOL;

$exists = \Illuminate\Support\Facades\DB::table('sub_menus')->where('sub_menu_id', 13)->exists();
echo $exists ? "DB check: Submenu 13 exists" : "DB check: Submenu 13 DOES NOT exist";
echo PHP_EOL;
