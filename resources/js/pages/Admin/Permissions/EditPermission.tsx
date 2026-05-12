import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { Pencil } from "lucide-react";
import { useState } from "react";

interface Role {
  role_id: number;
  role_name: string;
}

interface Menu {
  menu_id: number;
  menu_label: string;
  sub_menus: SubMenu[];
}

interface SubMenu {
  sub_menu_id: number;
  sub_menu_label: string;
}

interface Permission {
  menu_id: number;
  sub_menu_id: number | null;
}

interface PageProps {
  role: Role;
  menus: Menu[];
  existingPermissions: Permission[];
}

export default function EditPermission({ role, menus, existingPermissions }: PageProps) {
  const [selected, setSelected] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    existingPermissions.forEach(p => {
      const key = `${p.menu_id}-${p.sub_menu_id ?? 'null'}`;
      init[key] = true;
    });
    return init;
  });

  const toggleCheckbox = (menu_id: number, sub_menu_id: number | null) => {
    const key = `${menu_id}-${sub_menu_id ?? 'null'}`;
    setSelected(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const permissions = Object.entries(selected)
      .filter(([_, checked]) => checked)
      .map(([key]) => {
        const [menu_id, sub_menu_id] = key.split('-');
        return {
          menu_id: Number(menu_id),
          sub_menu_id: sub_menu_id === 'null' ? null : Number(sub_menu_id),
        };
      });

    router.post(route('permissions.bulkSave'), {
      role_id: role.role_id,
      permissions,
    });
  };

  return (
    <AppLayout>
      <Head title="Assign Permissions" />
      <div className="p-6 space-y-6">
        <h1 className="text-xl font-semibold text-gray-800">
          Assign Permissions to Role: {role.role_name}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Menus without submenus */}
          <div className="bg-white shadow rounded p-6">
            <h2 className="text-lg font-medium text-blue-700 mb-4">Menus</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {menus
                .filter(menu => menu.sub_menus.length === 0)
                .map(menu => {
                  const key = `${menu.menu_id}-null`;
                  return (
                    <label key={key} className="inline-flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={!!selected[key]}
                        onChange={() => toggleCheckbox(menu.menu_id, null)}
                        className="form-checkbox"
                      />
                      <span>{menu.menu_label}</span>
                    </label>
                  );
                })}
            </div>
          </div>

          {/* Menus with submenus */}
          <div className="bg-white shadow rounded p-6">
            <h2 className="text-lg font-medium text-blue-700 mb-4">Menus with Submenus</h2>
            <div className="space-y-6">
              {menus
                .filter(menu => menu.sub_menus.length > 0)
                .map(menu => (
                  <div key={menu.menu_id}>
                    <div className="font-semibold text-gray-700 mb-2">{menu.menu_label}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ml-4">
                      {menu.sub_menus.map(sub => {
                        const key = `${menu.menu_id}-${sub.sub_menu_id}`;
                        return (
                          <label key={key} className="inline-flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={!!selected[key]}
                              onChange={() => toggleCheckbox(menu.menu_id, sub.sub_menu_id)}
                              className="form-checkbox"
                            />
                            <span>{sub.sub_menu_label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Save button fixed at bottom */}
          <div className="flex justify-end sticky bottom-0 bg-gray-50 p-4 border-t border-gray-200">
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 transition"
            >
              {/*<Pencil className="w-4 h-4" />*/}
              Save Permissions
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
