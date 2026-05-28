import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Trash, Plus, MoreVertical } from 'lucide-react';
import React, { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Performance Objectives',
        href: '/performance-objectives',
    },
];

interface PerformanceObjective {
    performance_objective_id: number;
    five_year_plan?: { five_year_plan_name: string };
    financial_year?: { fiscal_year: string };
    strategy_key_result?: { key_result: string };
    objective_description: string;
}

interface PerformanceObjectivesProps {
    performanceObjectives: PerformanceObjective[];
}

export default function Index({ performanceObjectives }: PerformanceObjectivesProps) {
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this item?")) {
            router.delete(route('performance-objectives.destroy', id), {
                onSuccess: () => {
                    console.log("Deleted Successfully");
                },
                onError: (errors: any) => {
                    console.error("Delete Error:", errors);
                },
            });
        }
    };

    const truncateText = (text: string, maxWords: number) => {
        if (!text) return '';
        const words = text.split(' ');
        if (words.length <= maxWords) {
            return text;
        }
        const chunks = [];
        for (let i = 0; i < words.length; i += maxWords) {
            chunks.push(words.slice(i, i + maxWords).join(' '));
        }
        return chunks.map((chunk, index) => (
            <React.Fragment key={index}>
                {chunk}
                {index < chunks.length - 1 && <br />}
            </React.Fragment>
        ));
    };

    return (
        <AppLayout>
            <Head title="Performance Objectives List" />
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Performance Objectives</h1>
                    {/* Add Button */}
                    <Link href={route('performance-objectives.create')}>
                        <button
                            type="button"
                            className="inline-flex items-center space-x-2"
                        >
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 hover:bg-blue-600 text-white">
                                <Plus className="w-4 h-4" />
                            </span>
                            <span className="text-blue-600 font-semibold">ADD</span>
                        </button>
                    </Link>
                </div>
                <div className="overflow-x-auto bg-white shadow rounded">
                    <table className="min-w-full divide-y divide-gray-200">
                        <caption className="text-gray-500 text-sm pb-2 text-left px-4 pt-4">
                            A list of your recent performance objectives.
                        </caption>
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 text-left text-sm font-medium w-[100px]">ID</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Five Year Plan</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Financial Year</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Objective</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Objective Description</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {performanceObjectives.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="text-center text-gray-500 px-4 py-6">
                                        No performance objectives found.
                                    </td>
                                </tr>
                            ) : (
                                performanceObjectives.map((objective: PerformanceObjective) => (
                                    <tr key={objective.performance_objective_id} className="border-t hover:bg-gray-50 relative">
                                        <td className="px-4 py-2 font-medium">{objective.performance_objective_id}</td>
                                        <td className="px-4 py-2">{objective.five_year_plan?.five_year_plan_name || 'N/A'}</td>
                                        <td className="px-4 py-2">{objective.financial_year?.fiscal_year || 'N/A'}</td>
                                        <td className="px-4 py-2">{truncateText(objective.strategy_key_result?.key_result || '', 5)}</td>
                                        <td className="px-4 py-2">{truncateText(objective.objective_description || '', 5)}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-3">
                                            {/* Edit Button */}
                                            <Link href={route('performance-objectives.edit', objective.performance_objective_id)}>
                                                <button
                                                    aria-label="Edit"
                                                    className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                    type="button"
                                                >
                                                    <Pencil className="w-4 h-4 text-gray-500" />
                                                </button>
                                            </Link>
                                            {/* Delete Button */}
                                            <button
                                                aria-label="Delete"
                                                onClick={() => handleDelete(objective.performance_objective_id)}
                                                className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                type="button"
                                            >
                                                <Trash className="w-4 h-4 text-gray-500" />
                                            </button>
                                            {/* More Options Button */}
                                            <div className="relative">
                                                <button
                                                    onClick={() =>
                                                        setOpenMenuId(openMenuId === objective.performance_objective_id ? null : objective.performance_objective_id)
                                                    }
                                                    className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                    aria-label="More Options"
                                                    type="button"
                                                >
                                                    <MoreVertical className="w-4 h-4 text-gray-500" />
                                                </button>

                                                {/* Dropdown Menu */}
                                                {openMenuId === objective.performance_objective_id && (
                                                    <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded shadow-lg z-10">
                                                        <Link
                                                            href={route('performance-keyresults.index')}
                                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                        >
                                                            Key Results
                                                        </Link>
                                                    </div>
                                                )}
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
