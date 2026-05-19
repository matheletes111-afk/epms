import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Trash, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Designation List',
        href: '/designations',
    },
];

interface Designation {
    designation_id: number;
    designation_name: string;
    designation_description: string;
    is_active: boolean;
    created_on: string;
}

interface DesignationsProps {
    designations: Designation[];
}

export default function Designations({ designations }: DesignationsProps) {
    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this designation?")) {
            router.delete(route('designations.destroy', id), {
                onSuccess: () => {
                    console.log("Designation deleted successfully.");
                },
                onError: (errors) => {
                    console.error("Delete Error:", errors);
                }
            });
        }
    };

    return (
        <AppLayout>
            <Head title="Designation List" />
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Designations</h1>
                    <Link href={route('designations.create')}>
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
                        <caption className="text-gray-500 text-sm pb-2 text-left px-4 pt-4">
                            A list of your designations.
                        </caption>
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 text-left text-sm font-medium w-[100px]">ID</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Designation Name</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Description</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Status</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Created On</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {designations.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="text-center text-gray-500 px-4 py-6">
                                        No designations found.
                                    </td>
                                </tr>
                            ) : (
                                designations.map((designation: Designation) => (
                                    <tr key={designation.designation_id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-2 font-medium">{designation.designation_id}</td>
                                        <td className="px-4 py-2">{designation.designation_name}</td>
                                        <td className="px-4 py-2 max-w-[300px] truncate">{designation.designation_description}</td>
                                        <td className="px-4 py-2">
                                            <span className={`px-2 py-1 text-xs rounded-full ${designation.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                {designation.is_active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-2">{new Date(designation.created_on).toLocaleDateString()}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-3">
                                            <Link href={route('designations.edit', designation.designation_id)}>
                                                <button
                                                    aria-label="Edit"
                                                    className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                    type="button"
                                                >
                                                    <Pencil className="w-4 h-4 text-gray-500" />
                                                </button>
                                            </Link>
                                            <Link
                                                method="post"
                                                href={route('designations.toggle-status', designation.designation_id)}
                                                as="button"
                                                className="inline-flex items-center px-2 py-1 text-xs font-medium rounded transition"
                                                style={{
                                                    backgroundColor: designation.is_active ? '#fee2e2' : '#dcfce7',
                                                    color: designation.is_active ? '#b91c1c' : '#15803d',
                                                }}
                                            >
                                                {designation.is_active ? 'Inactive' : 'Active'}
                                            </Link>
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