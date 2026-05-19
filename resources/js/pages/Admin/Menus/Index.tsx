import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Trash, Plus, List as ListIcon, Search, Layout } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useMemo } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Settings',
        href: '#',
    },
    {
        title: 'Menus',
        href: '/menus',
    },
];

interface Menu {
    menu_id: number;
    menu_label: string;
    created_at: string;
}

interface MenusProps {
    menus: Menu[];
}

export default function Index({ menus }: MenusProps) {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredMenus = useMemo(() => {
        if (!searchTerm) return menus;
        return menus.filter((menu) =>
            menu.menu_label.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [menus, searchTerm]);

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this menu? This will remove all associated sub-menus and permissions.")) {
            router.delete(route('menus.destroy', id));
        }
    };

    return (
        <AppLayout>
            <Head title="Navigation Menus" />

            <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <Layout className="w-8 h-8 text-indigo-600" />
                            Navigation Menus
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Define top-level system modules and their display labels.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Filter menus..."
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm transition-all"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <Link href={route('menus.create')}>
                            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 flex items-center gap-2 shadow-sm transition-all">
                                <Plus className="w-4 h-4" />
                                Add Menu
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider w-[100px]">ID</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Module Label</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Created On</th>
                                <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredMenus.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="text-center text-gray-500 px-6 py-12 italic">
                                        <div className="flex flex-col items-center gap-2">
                                            <ListIcon className="w-10 h-10 text-gray-300" />
                                            <span>No menus found.</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredMenus.map((menu: Menu) => (
                                    <tr key={menu.menu_id} className="hover:bg-indigo-50/30 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-400">#{menu.menu_id}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-bold text-gray-900">{menu.menu_label}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(menu.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex justify-end gap-3">
                                                <Link
                                                    href={route('menus.edit', menu.menu_id)}
                                                    className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-colors"
                                                    title="Edit Menu"
                                                >
                                                    <Pencil className="w-4 h-4" />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(menu.menu_id)}
                                                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                                                    title="Delete Menu"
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
