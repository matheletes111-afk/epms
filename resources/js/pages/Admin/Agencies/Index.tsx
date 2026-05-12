import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Trash, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Agency {
    id: number;
    agency_name: string;
    created_at: string;
    updated_at: string;
}

interface AgenciesProps {
    agencies: Agency[];
}

export default function Index({ agencies }: AgenciesProps) {
    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this agency?")) {
            router.delete(route('agencies.destroy', id), {
                onSuccess: () => {
                    console.log("Agency deleted successfully.");
                },
                onError: (errors: any) => {
                    console.error("Delete Error:", errors);
                }
            });
        }
    };

    return (
        <AppLayout>
            <Head title="Agencies" />
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Agencies</h1>
                    <Link href={route('agencies.create')}>
                         <Button
                            size="sm"
                            variant="outline"
                            aria-label="Create Agency"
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
                                <th className="px-4 py-2 text-left text-sm font-medium">Agency Name</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Created At</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Updated At</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {agencies.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="text-center text-gray-500 px-4 py-6">
                                        No agencies found.
                                    </td>
                                </tr>
                            ) : (
                                agencies.map((agency: Agency) => (
                                    <tr key={agency.id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-2 font-medium">{agency.id}</td>
                                        <td className="px-4 py-2">{agency.agency_name}</td>
                                        <td className="px-4 py-2">{new Date(agency.created_at).toLocaleDateString()}</td>
                                        <td className="px-4 py-2">{new Date(agency.updated_at).toLocaleDateString()}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-3">
                                            <Link href={route('agencies.edit', agency.id)}>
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
                                                onClick={() => handleDelete(agency.id)}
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