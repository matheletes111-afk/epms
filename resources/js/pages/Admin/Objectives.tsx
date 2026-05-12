import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Trash, Plus, MoreVertical } from 'lucide-react';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Objectives List',
        href: '/settings/appearance',
    },
];

interface Objective {
    id: number;
    five_year_plan: { five_year_plan_name: string };
    objective: string;
    objective_desc: string;
}

interface ObjectivesProps {
    obj: { data: Objective[] };
}

export default function Objectives(props: ObjectivesProps) {
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this item?")) {
            router.delete(route('objectives.destroy', id), {
                onSuccess: () => {
                    console.log("Deleted Successfully");
                },
                onError: (errors: any) => {
                    console.error("Delete Error:", errors);
                }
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
            <Head title="Objectives List" />
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Objectives</h1>
                    <Link href={route('objectives.create')}>
                        <Button
                            size="sm"
                            variant="outline"
                            aria-label="Create Objective"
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
                                <th className="px-4 py-2 text-left text-sm font-medium">Five Year Plan</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Objective</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Objective Description</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {props.obj.data.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="text-center text-gray-500 px-4 py-6">
                                        No objectives found.
                                    </td>
                                </tr>
                            ) : (
                                props.obj.data.map((objective: Objective) => (
                                    <tr key={objective.id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-2 font-medium">{objective.id}</td>
                                        <td className="px-4 py-2">{objective.five_year_plan.five_year_plan_name}</td>
                                        <td className="px-4 py-2">{truncateText(objective.objective, 5)}</td>
                                        <td className="px-4 py-2">{truncateText(objective.objective_desc, 5)}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-3 relative">
                                            {/* Edit Button */}
                                            <Link href={route('objectives.edit', objective.id)}>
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
                                                onClick={() => handleDelete(objective.id)}
                                                className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                type="button"
                                            >
                                                <Trash className="w-4 h-4 text-gray-500" />
                                            </button>

                                            {/* 3 Dots Menu */}
                                            <div className="relative">
                                                <button
                                                    aria-label="More options"
                                                    onClick={() => setOpenMenuId(openMenuId === objective.id ? null : objective.id)}
                                                    className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                    type="button"
                                                >
                                                    <MoreVertical className="w-4 h-4 text-gray-500" />
                                                </button>
                                                {openMenuId === objective.id && (
                                                    <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded shadow-lg z-10">
                                                        <Link
                                                            href={route('keyresults.index')}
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
