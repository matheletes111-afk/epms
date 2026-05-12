import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Trash, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Division List',
        href: '/admin/divisions',
    },
];

interface Division {
    division_id: number;
    division_name: string;
    phone_no: string;
    email: string;
    department: {
        department_name: string;
    };
}

interface DivisionsProps {
    divisions: Division[];
}

export default function Divisions({ divisions }: DivisionsProps) {

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this division?")) {
            router.delete(route('admin.divisions.destroy', id), {
                onSuccess: () => {
                    console.log("Division deleted successfully.");
                },
                onError: (errors) => {
                    console.error("Delete Error:", errors);
                }
            });
        }
    };

    return (
        <AppLayout>
            <Head title="Division List" />
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Divisions</h1>
                    <Link href={route('admin.divisions.create')}>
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
                                <th className="px-4 py-2 text-left text-sm font-medium w-[80px]">ID</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Department</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Division Name</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Phone Number</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Email</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {divisions.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="text-center text-gray-500 px-4 py-6">
                                        No divisions found.
                                    </td>
                                </tr>
                            ) : (
                                divisions.map((division: Division) => (
                                    <tr key={division.division_id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-2 font-medium">{division.division_id}</td>
                                        <td className="px-4 py-2">{division.department.department_name}</td>
                                        <td className="px-4 py-2">{division.division_name}</td>
                                        <td className="px-4 py-2">{division.phone_no}</td>
                                        <td className="px-4 py-2">{division.email}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-3">
                                            <Link href={route('admin.divisions.edit', division.division_id)}>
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
                                                onClick={() => handleDelete(division.division_id)}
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