import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { Pencil, Search, CheckSquare, Square, XCircle, ShieldCheck, ChevronRight, ChevronDown, Copy } from "lucide-react";
import { useState, useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from '@/components/ui/button';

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
  roles: Role[]; // Added this
  menus: Menu[];
  existingPermissions: Permission[];
}

export default function EditPermission({ role, roles, menus, existingPermissions }: PageProps) {
  const [search, setSearch] = useState("");
  const [isCopying, setIsCopying] = useState(false);
  const [selected, setSelected] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    existingPermissions.forEach(p => {
      const key = `${p.menu_id}-${p.sub_menu_id ?? 'null'}`;
      init[key] = true;
    });
    return init;
  });

  // Keep track of initial state to show what changed
  const initialState = useMemo(() => {
    const init: Record<string, boolean> = {};
    existingPermissions.forEach(p => {
      const key = `${p.menu_id}-${p.sub_menu_id ?? 'null'}`;
      init[key] = true;
    });
    return init;
  }, [existingPermissions]);

  const hasChanges = useMemo(() => {
    const currentKeys = Object.keys(selected).filter(k => selected[k]);
    const initialKeys = Object.keys(initialState).filter(k => initialState[k]);

    if (currentKeys.length !== initialKeys.length) return true;
    return currentKeys.some(k => !initialState[k]) || initialKeys.some(k => !selected[k]);
  }, [selected, initialState]);

  const toggleCheckbox = (menu_id: number, sub_menu_id: number | null) => {
    const key = `${menu_id}-${sub_menu_id ?? 'null'}`;
    setSelected(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleGroup = (menu: Menu) => {
    const keys: string[] = [];
    if (menu.sub_menus.length === 0) {
      keys.push(`${menu.menu_id}-null`);
    } else {
      menu.sub_menus.forEach(sub => {
        keys.push(`${menu.menu_id}-${sub.sub_menu_id}`);
      });
    }

    const allSelected = keys.every(key => selected[key]);

    setSelected(prev => {
      const next = { ...prev };
      keys.forEach(key => {
        next[key] = !allSelected;
      });
      return next;
    });
  };

  const selectAll = () => {
    const next: Record<string, boolean> = {};
    menus.forEach(menu => {
      if (menu.sub_menus.length === 0) {
        next[`${menu.menu_id}-null`] = true;
      } else {
        menu.sub_menus.forEach(sub => {
          next[`${menu.menu_id}-${sub.sub_menu_id}`] = true;
        });
      }
    });
    setSelected(next);
  };

  const deselectAll = () => {
    setSelected({});
  };

  const filteredMenus = useMemo(() => {
    if (!search) return menus;
    const lowerSearch = search.toLowerCase();
    return menus.filter(menu =>
      menu.menu_label.toLowerCase().includes(lowerSearch) ||
      menu.sub_menus.some(sub => sub.sub_menu_label.toLowerCase().includes(lowerSearch))
    );
  }, [menus, search]);

  const resetChanges = () => {
    if (confirm("Are you sure you want to discard all unsaved changes?")) {
      setSelected(initialState);
    }
  };

  const handleCopyPermissions = (sourceRoleId: string) => {
    if (!sourceRoleId) return;
    if (confirm("This will overwrite all current selections. Are you sure?")) {
      setIsCopying(true);
      router.post(route('permissions.copy'), {
        target_role_id: role.role_id,
        source_role_id: Number(sourceRoleId)
      }, {
        onFinish: () => setIsCopying(false)
      });
    }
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
      <Head title={`Permissions: ${role.role_name}`} />

      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <ShieldCheck className="w-8 h-8 text-indigo-600" />
                Role Permissions
              </h1>
              {hasChanges && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 animate-pulse">
                  Unsaved changes
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-gray-500">
              Manage permissions for <span className="font-semibold text-indigo-600">{role.role_name}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Copy Permissions Section */}
            {roles.length > 0 && (
              <div className="flex items-center gap-2 border-r pr-3 border-gray-200">
                <Select
                  onValueChange={handleCopyPermissions}
                  disabled={isCopying}
                >
                  <SelectTrigger className="w-[180px] h-9 text-xs bg-white border-indigo-200 text-indigo-700 hover:bg-indigo-50 transition-colors">
                    <div className="flex items-center gap-2">
                      <Copy className="w-3.5 h-3.5" />
                      <SelectValue placeholder="Copy from role..." />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((r) => (
                      <SelectItem key={r.role_id} value={String(r.role_id)}>
                        {r.role_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search permissions..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <button
              onClick={selectAll}
              type="button"
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
            >
              <CheckSquare className="w-4 h-4 mr-2 text-green-600" />
              Select All
            </button>

            <button
              onClick={deselectAll}
              type="button"
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
            >
              <XCircle className="w-4 h-4 mr-2 text-red-500" />
              Clear All
            </button>

            {hasChanges && (
              <button
                onClick={resetChanges}
                type="button"
                className="inline-flex items-center px-3 py-2 border border-amber-300 shadow-sm text-sm font-medium rounded-md text-amber-700 bg-amber-50 hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-all"
              >
                Undo Changes
              </button>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 pb-24">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredMenus.map((menu) => {
              const menuKeys = menu.sub_menus.length === 0
                ? [`${menu.menu_id}-null`]
                : menu.sub_menus.map(sub => `${menu.menu_id}-${sub.sub_menu_id}`);

              const selectedCount = menuKeys.filter(k => selected[k]).length;
              const isAllSelected = selectedCount === menuKeys.length;
              const isPartiallySelected = selectedCount > 0 && selectedCount < menuKeys.length;

              const groupHasChanges = menuKeys.some(k => selected[k] !== initialState[k]);

              return (
                <div key={menu.menu_id} className={`bg-white overflow-hidden shadow-sm border rounded-xl hover:shadow-md transition-all duration-300 ${groupHasChanges ? 'border-amber-300 ring-1 ring-amber-100' : 'border-gray-200'}`}>
                  <div className={`px-5 py-4 border-b flex items-center justify-between transition-colors ${
                    isAllSelected ? 'bg-indigo-50 border-indigo-100' :
                    groupHasChanges ? 'bg-amber-50 border-amber-100' :
                    'bg-gray-50 border-gray-200'
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${isAllSelected ? 'bg-indigo-100 text-indigo-700' : 'bg-white text-gray-500 border border-gray-200'}`}>
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className={`text-lg font-bold flex items-center gap-2 ${isAllSelected ? 'text-indigo-900' : 'text-gray-900'}`}>
                          {menu.menu_label}
                          {groupHasChanges && <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {selectedCount} of {menuKeys.length} selected
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleGroup(menu)}
                      className={`inline-flex items-center px-3 py-1.5 rounded-md text-xs font-semibold shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                        isAllSelected
                          ? 'bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500'
                          : isPartiallySelected
                            ? 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200 focus:ring-indigo-400'
                            : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-indigo-500'
                      }`}
                    >
                      {isAllSelected ? <CheckSquare className="w-3.5 h-3.5 mr-1.5" /> : <Square className="w-3.5 h-3.5 mr-1.5" />}
                      {isAllSelected ? 'Deselect Group' : 'Select Group'}
                    </button>
                  </div>

                  <div className="p-5">
                    {menu.sub_menus.length === 0 ? (
                      <div className="flex items-center">
                        <label className="relative flex items-start cursor-pointer group">
                          <div className="flex items-center h-5">
                            <input
                              type="checkbox"
                              checked={!!selected[`${menu.menu_id}-null`]}
                              onChange={() => toggleCheckbox(menu.menu_id, null)}
                              className="focus:ring-indigo-500 h-5 w-5 text-indigo-600 border-gray-300 rounded cursor-pointer transition-all"
                            />
                          </div>
                          <div className="ml-3 text-sm">
                            <span className={`font-medium transition-colors ${
                              selected[`${menu.menu_id}-null`] !== initialState[`${menu.menu_id}-null`]
                                ? 'text-amber-700 font-bold'
                                : selected[`${menu.menu_id}-null`]
                                  ? 'text-indigo-700'
                                  : 'text-gray-700 group-hover:text-gray-900'
                            }`}>
                              Enable access to {menu.menu_label}
                              {selected[`${menu.menu_id}-null`] !== initialState[`${menu.menu_id}-null`] && (
                                <span className="ml-2 text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-600">
                                  {selected[`${menu.menu_id}-null`] ? 'Added' : 'Removed'}
                                </span>
                              )}
                            </span>
                          </div>
                        </label>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {menu.sub_menus.map((sub) => {
                          const key = `${menu.menu_id}-${sub.sub_menu_id}`;
                          const isSelected = !!selected[key];
                          const wasSelected = !!initialState[key];
                          const isChanged = isSelected !== wasSelected;

                          return (
                            <label key={key} className={`relative flex items-start p-3 border rounded-lg cursor-pointer transition-all group hover:border-indigo-300 hover:bg-indigo-50/30 ${
                              isChanged
                                ? 'border-amber-300 bg-amber-50/30 shadow-inner'
                                : isSelected
                                  ? 'border-indigo-200 bg-indigo-50/50'
                                  : 'border-gray-100'
                            }`}>
                              <div className="flex items-center h-5">
                                <input
                                  type="checkbox"
                                  checked={isSelected}
                                  onChange={() => toggleCheckbox(menu.menu_id, sub.sub_menu_id)}
                                  className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded cursor-pointer"
                                />
                              </div>
                              <div className="ml-3 text-sm">
                                <span className={`font-medium block transition-colors ${
                                  isChanged
                                    ? 'text-amber-800'
                                    : isSelected
                                      ? 'text-indigo-700'
                                      : 'text-gray-700 group-hover:text-gray-900'
                                }`}>
                                  {sub.sub_menu_label}
                                  {isChanged && (
                                    <span className="ml-2 text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-600">
                                      {isSelected ? 'Added' : 'Removed'}
                                    </span>
                                  )}
                                </span>
                              </div>
                            </label>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>


          {filteredMenus.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
              <Search className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No permissions found</h3>
              <p className="mt-1 text-sm text-gray-500">Try adjusting your search for "{search}"</p>
              <div className="mt-6">
                <button
                  onClick={() => setSearch("")}
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Clear search
                </button>
              </div>
            </div>
          )}

          {/* Sticky bottom bar */}
          <div className="fixed bottom-0 inset-x-0 bg-white/80 backdrop-blur-md border-t border-gray-200 p-4 z-10 sm:ml-64 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8">
              <div className="hidden sm:block">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-indigo-600">
                    {Object.values(selected).filter(Boolean).length}
                  </span> permissions selected for this role.
                </p>
              </div>
              <div className="flex gap-4 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => router.get(route('permissions.index'))}
                  className="flex-1 sm:flex-none inline-flex justify-center items-center px-6 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 sm:flex-none inline-flex justify-center items-center px-8 py-3 border border-transparent shadow-sm text-base font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Pencil className="w-5 h-5 mr-2" />
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}

