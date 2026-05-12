import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Trash, Plus } from 'lucide-react';

import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'National Integrity Assessments',
        href: '/national-integrity-assessments',
    },
];

interface Assessment {
    id: number;
    series: string;
    Score: string;
    Level: string;
    Remarks?: string;
}

interface NationalIntegrityAssessmentIndexProps {
    assessments: Assessment[];
}

export default function NationalIntegrityAssessmentIndex({ assessments }: NationalIntegrityAssessmentIndexProps) {
    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this assessment?")) {
            router.delete(route('national-integrity-assessments.destroy', id), {
                onSuccess: () => {
                    console.log("Assessment deleted successfully.");
                },
                onError: (errors: any) => {
                    console.error("Delete Error:", errors);
                }
            });
        }
    };

    return (
        <AppLayout>
            <Head title="National Integrity Assessments" />

            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">National Integrity Assessments</h1>
                    <Link href={route('national-integrity-assessments.create')}>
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
                                <th className="px-4 py-2 text-left text-sm font-medium">Series</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Score</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Level</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Remarks</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {assessments.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="text-center text-gray-500 px-4 py-6">
                                        No assessments found.
                                    </td>
                                </tr>
                            ) : (
                                assessments.map((assessment: Assessment) => (
                                    <tr key={assessment.id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-2">{assessment.series}</td>
                                        <td className="px-4 py-2">{assessment.Score}</td>
                                        <td className="px-4 py-2">{assessment.Level}</td>
                                        <td className="px-4 py-2">{assessment.Remarks || '-'}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-3">
                                            <Link href={route('national-integrity-assessments.edit', assessment.id)}>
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
                                                onClick={() => handleDelete(assessment.id)}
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