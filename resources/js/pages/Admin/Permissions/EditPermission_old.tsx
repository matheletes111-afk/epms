import React, { useState } from "react";
import { usePage, router } from "@inertiajs/react";

export default function EditPermission() {
    const { role, menus = [], existingPermissions = [] } = usePage().props;

    const [selected, setSelected] = useState(() =>
        existingPermissions.map((p) => ({
            menu_id: p.menu_id,
            sub_menu_id: p.sub_menu_id,
        }))
    );

    const isChecked = (menu_id, sub_menu_id = null) =>
        selected.some(
            (p) => p.menu_id === menu_id && p.sub_menu_id === sub_menu_id
        );

    const toggleCheck = (menu_id, sub_menu_id = null) => {
        if (isChecked(menu_id, sub_menu_id)) {
            setSelected((prev) =>
                prev.filter(
                    (p) => !(p.menu_id === menu_id && p.sub_menu_id === sub_menu_id)
                )
            );
        } else {
            setSelected((prev) => [...prev, { menu_id, sub_menu_id }]);
        }
    };

    const handleSave = () => {
        router.post(
            route("permissions.save", role.role_id),
            { permissions: selected },
            { preserveScroll: true }
        );
    };

    // Menus without submenus
    const menusWithoutSub = menus.filter(
        (m) => !m.subMenus || m.subMenus.length === 0
    );

    // All submenus (with parent menu label)
    const allSubMenus = menus
        .filter((m) => m.subMenus && m.subMenus.length > 0)
        .flatMap((m) =>
            m.subMenus.map((sm) => ({
                ...sm,
                menu_id: m.menu_id,
                menu_label: m.menu_label,
            }))
        );

    return (
        <div className="p-6">
            <h1 className="text-xl font-bold mb-4">
                Edit Permissions for Role: {role.role_name}
            </h1>

            {/* SECTION 1: Menus without submenus */}
            <h2 className="font-semibold mb-2">Menus</h2>
            <div className="space-y-2">
                {menusWithoutSub.map((menu) => (
                    <label key={menu.menu_id} className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            checked={isChecked(menu.menu_id, null)}
                            onChange={() => toggleCheck(menu.menu_id, null)}
                        />
                        <span>{menu.menu_label}</span>
                    </label>
                ))}
            </div>

            {/* SECTION 2: All submenus */}
            <h2 className="font-semibold mt-6 mb-2">Submenus</h2>
            <div className="space-y-2">
                {allSubMenus.map((sub) => (
                    <label
                        key={sub.sub_menu_id}
                        className="flex items-center space-x-2"
                    >
                        <input
                            type="checkbox"
                            checked={isChecked(sub.menu_id, sub.sub_menu_id)}
                            onChange={() => toggleCheck(sub.menu_id, sub.sub_menu_id)}
                        />
                        <span>
                            {sub.menu_label} → {sub.sub_menu_label}
                        </span>
                    </label>
                ))}
            </div>

            <button
                onClick={handleSave}
                className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                Save Permissions
            </button>
        </div>
    );
}
