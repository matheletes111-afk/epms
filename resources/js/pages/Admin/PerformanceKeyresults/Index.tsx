import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Trash, Plus, MoreVertical } from 'lucide-react';
import React, { useState } from 'react';

interface PerformanceKeyresultIndexProps {
    keyResults: Array<{
        performance_key_results_id: number;
        key_result: string;
        key_result_description: string;
        performance_objective?: {
            objective_description: string;
            five_year_plan?: { five_year_plan_name: string };
            strategy_key_result?: { key_result: string };
        };
        financial_year?: { fiscal_year: string };
    }>;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Performance Key Results', href: '/performance-keyresults' },
];

export default function PerformanceKeyresultIndex({ keyResults }: PerformanceKeyresultIndexProps) {
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this item?")) {
            router.delete(route('performance-keyresults.destroy', id), {
                onSuccess: () => console.log("Deleted Successfully"),
                onError: (errors: any) => console.error("Delete Error:", errors),
            });
        }
    };

    const truncateText = (text: string, maxWords: number) => {
        if (!text) return '';
        const words = text.split(' ');
        if (words.length <= maxWords) return text;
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
            <Head title="Performance Key Results" />
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Performance Key Results</h1>
                    <Link href={route('performance-keyresults.create')}>
                        <button type="button" className="inline-flex items-center space-x-2">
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
                            A list of your performance key results.
                        </caption>
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 text-left text-sm font-medium w-[100px]">ID</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Five Year Plan</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Financial Year</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Objective</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Key Result</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Description</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {keyResults.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="text-center text-gray-500 px-4 py-6">
                                        No performance key results found.
                                    </td>
                                </tr>
                            ) : (
                                keyResults.map((kr) => (
                                    <tr key={kr.performance_key_results_id} className="border-t hover:bg-gray-50 relative">
                                        <td className="px-4 py-2 font-medium">{kr.performance_key_results_id}</td>
                                        <td className="px-4 py-2">{truncateText(kr.performance_objective?.five_year_plan?.five_year_plan_name || '', 5)}</td>
                                        <td className="px-4 py-2">{truncateText(kr.financial_year?.fiscal_year || '', 5)}</td>
                                        <td className="px-4 py-2">{truncateText(kr.performance_objective?.strategy_key_result?.key_result || '', 5)}</td>
                                        <td className="px-4 py-2">{truncateText(kr.key_result, 5)}</td>
                                        <td className="px-4 py-2">{truncateText(kr.key_result_description, 5)}</td>

                                        <td className="px-4 py-2 flex justify-end space-x-3">
                                            {/* Edit Button */}
                                            <Link href={route('performance-keyresults.edit', kr.performance_key_results_id)}>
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
                                                onClick={() => handleDelete(kr.performance_key_results_id)}
                                                className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                type="button"
                                            >
                                                <Trash className="w-4 h-4 text-gray-500" />
                                            </button>

                                            {/* 3 Dots Menu */}
                                            <div className="relative">
                                                <button
                                                    onClick={() =>
                                                        setOpenMenuId(openMenuId === kr.performance_key_results_id ? null : kr.performance_key_results_id)
                                                    }
                                                    className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                    aria-label="More Options"
                                                    type="button"
                                                >
                                                    <MoreVertical className="w-4 h-4 text-gray-500" />
                                                </button>

                                                {openMenuId === kr.performance_key_results_id && (
                                                    <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg z-10">
                                                        <Link
                                                            href={route('performance-kpis.index')}
                                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                        >
                                                            Performance KPIs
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
