import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Trash, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Performance Status Scales',
        href: '/performance-status-scales',
    },
];

interface Scale {
    performance_status_scale_id: number;
    start_value: number;
    end_value: number;
    scale_rating: string;
    remarks?: string;
}

interface PerformanceStatusScaleIndexProps {
    scales: Scale[];
}

export default function PerformanceStatusScaleIndex({ scales }: PerformanceStatusScaleIndexProps) {
    const { flash } = usePage().props;

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this performance status scale?")) {
            router.delete(route('performance-status-scales.destroy', id), {
                onSuccess: () => {
                    console.log("Performance status scale deleted successfully.");
                },
                onError: (errors: any) => {
                    console.error("Delete Error:", errors);
                }
            });
        }
    };

    return (
        <AppLayout>
            <Head title="Performance Status Scales" />

            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Performance Status Scales</h1>
                    <Link href={route('performance-status-scales.create')}>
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
                                <th className="px-4 py-2 text-left text-sm font-medium">Start Value</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">End Value</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Scale Rating</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Remarks</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {scales.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="text-center text-gray-500 px-4 py-6">
                                        No performance status scales found.
                                    </td>
                                </tr>
                            ) : (
                                scales.map((scale: Scale) => (
                                    <tr key={scale.performance_status_scale_id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-2">{scale.start_value}</td>
                                        <td className="px-4 py-2">{scale.end_value}</td>
                                        <td className="px-4 py-2">{scale.scale_rating}</td>
                                        <td className="px-4 py-2">{scale.remarks || '-'}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-3">
                                            <Link href={route('performance-status-scales.edit', scale.performance_status_scale_id)}>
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
                                                onClick={() => handleDelete(scale.performance_status_scale_id)}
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