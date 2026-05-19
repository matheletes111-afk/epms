import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Trash, Plus, Search, ListTree, Layout } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useMemo } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Settings',
        href: '#',
    },
    {
        title: 'Sub-Menus',
        href: '/submenus',
    },
];

interface SubMenu {
    sub_menu_id: number;
    sub_menu_label: string;
    menu?: { menu_label: string };
}

interface SubMenusProps {
    submenus: SubMenu[];
}

export default function SubMenus({ submenus }: SubMenusProps) {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredSubMenus = useMemo(() => {
        if (!searchTerm) return submenus;
        const lowerSearch = searchTerm.toLowerCase();
        return submenus.filter((sub) =>
            sub.sub_menu_label.toLowerCase().includes(lowerSearch) ||
            (sub.menu?.menu_label && sub.menu.menu_label.toLowerCase().includes(lowerSearch))
        );
    }, [submenus, searchTerm]);

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this sub-menu? This will remove all associated permissions.")) {
            router.delete(route('submenus.destroy', id));
        }
    };

    return (
        <AppLayout>
            <Head title="Navigation Sub-Menus" />

            <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <ListTree className="w-8 h-8 text-indigo-600" />
                            Navigation Sub-Menus
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Manage second-level navigation items within system modules.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Filter sub-menus..."
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm transition-all"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <Link href={route('submenus.create')}>
                            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 flex items-center gap-2 shadow-sm transition-all">
                                <Plus className="w-4 h-4" />
                                Add Sub-Menu
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider w-[100px]">ID</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Sub-Menu Label</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Parent Module</th>
                                <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredSubMenus.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="text-center text-gray-500 px-6 py-12 italic">
                                        <div className="flex flex-col items-center gap-2">
                                            <ListTree className="w-10 h-10 text-gray-300" />
                                            <span>No sub-menus found.</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredSubMenus.map((submenu: SubMenu) => (
                                    <tr key={submenu.sub_menu_id} className="hover:bg-indigo-50/30 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-400">#{submenu.sub_menu_id}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-bold text-gray-900">{submenu.sub_menu_label}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <div className="p-1 bg-gray-100 rounded">
                                                    <Layout className="w-3.5 h-3.5 text-gray-500" />
                                                </div>
                                                <span className="text-sm font-medium text-gray-700">
                                                    {submenu.menu?.menu_label || 'No Parent'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex justify-end gap-3">
                                                <Link
                                                    href={route('submenus.edit', submenu.sub_menu_id)}
                                                    className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-colors"
                                                    title="Edit Sub-Menu"
                                                >
                                                    <Pencil className="w-4 h-4" />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(submenu.sub_menu_id)}
                                                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                                                    title="Delete Sub-Menu"
                                                >
                                                    <Trash className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
