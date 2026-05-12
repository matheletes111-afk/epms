import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Trash, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Menu List',
        href: '/settings/appearance',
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
    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this menu?")) {
            router.delete(route('menus.destroy', id), {
                onSuccess: () => {
                    console.log("Menu deleted successfully.");
                },
                onError: (errors: any) => {
                    console.error("Delete Error:", errors);
                }
            });
        }
    };

    return (
        <AppLayout>
            <Head title="Menu List" />
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Menus</h1>
                    <Link href={route('menus.create')}>
                         <Button
                            size="sm"
                            variant="outline"
                            aria-label="Create Five Year Plan"
                            className="flex items-center gap-2 border-none bg-transparent shadow-none hover:bg-blue-50"
                        >
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500">
                                <Plus className="w-4 h-4 text-white" />
                            </span>
                            <span className="text-blue-600 font-semibold">ADD</span>
                        </Button>
                    </Link>
                </div>
                <div className="overflow-x-auto bg-white shadow rounded">
                    <table className="min-w-full divide-y divide-gray-200">
                        
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 text-left text-sm font-medium w-[100px]">ID</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Menu Label</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Created At</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {menus.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="text-center text-gray-500 px-4 py-6">
                                        No menus found.
                                    </td>
                                </tr>
                            ) : (
                                menus.map((menu: Menu) => (
                                    <tr key={menu.menu_id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-2 font-medium">{menu.menu_id}</td>
                                        <td className="px-4 py-2">{menu.menu_label}</td>
                                        <td className="px-4 py-2">{new Date(menu.created_at).toLocaleDateString()}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-3">
                                            <Link href={route('menus.edit', menu.menu_id)}>
                                                <button
                                                    aria-label="Edit"
                                                    className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                    type="button"
                                                >
                                                    <Pencil className="w-4 h-4 text-gray-500" />
                                                </button>
                                            </Link>
                                            <button
                                                aria-label="Delete"
                                                onClick={() => handleDelete(menu.menu_id)}
                                                className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                type="button"
                                            >
                                                <Trash className="w-4 h-4 text-gray-500" />
                                            </button>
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
