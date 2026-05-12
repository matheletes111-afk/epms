import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Button } from "@/components/ui/button";
import { router } from '@inertiajs/react';
import { Pencil, Trash, Plus } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Assessment List',
        href: '/assessments',
    },
];

interface Assessment {
    assessment_id: number;
    assessment_year: number;
    created_on: string;
}

interface AssessmentsProps {
    assessments: Assessment[];
}

export default function Assessments({ assessments }: AssessmentsProps) {
    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this assessment?")) {
            router.delete(route('assessments.destroy', id), {
                onSuccess: () => {
                    console.log("Assessment deleted successfully.");
                },
                onError: (errors) => {
                    console.error("Delete Error:", errors);
                }
            });
        }
    };

    return (
        <AppLayout>
            <Head title="Assessment List" />
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Assessments</h1>
                    <Link href={route('assessments.create')}>
                       <Button
                            size="sm"
                            variant="outline"
                            aria-label="Create Assessment"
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
                                <th className="px-4 py-2 text-left text-sm font-medium">ID</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Assessment Year</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Created On</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {assessments.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="text-center text-gray-500 px-4 py-6">
                                        No assessments found.
                                    </td>
                                </tr>
                            ) : (
                                assessments.map((assessment) => (
                                    <tr key={assessment.assessment_id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-2 font-medium">{assessment.assessment_id}</td>
                                        <td className="px-4 py-2">{assessment.assessment_year}</td>
                                        <td className="px-4 py-2">{new Date(assessment.created_on).toLocaleDateString()}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-3">
                                            <Link href={route('assessments.edit', assessment.assessment_id)}>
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
                                                onClick={() => handleDelete(assessment.assessment_id)}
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