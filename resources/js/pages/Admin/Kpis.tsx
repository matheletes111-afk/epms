import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import React from 'react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Trash, Plus } from 'lucide-react';
import { router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Kpi List',
        href: '/settings/appearance',
    },
];

interface Kpi {
    id: number;
    five_year_plan?: { five_year_plan_name: string } | null;
    objective_id?: { objective: string } | null;
    keyresult_id?: { key_result: string } | null;
    kpi: string;
    kpi_desc: string;
}

interface KpisProps {
    kpis: { data: Kpi[] };
}

export default function Kpis(props: KpisProps) {
    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this item?")) {
            router.delete(route('kpis.destroy', id), {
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
            <Head title="Kpi List" />
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">KPIs</h1>
                    <Link href={route('kpis.create')}>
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
                                <th className="px-4 py-2 text-left text-sm font-medium">Five Year Plan</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Objective</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Key Result</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">KPI</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">KPI Description</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {props.kpis.data.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="text-center text-gray-500 px-4 py-6">
                                        No KPIs found.
                                    </td>
                                </tr>
                            ) : (
                                props.kpis.data.map((kpi: Kpi) => (
                                    <tr key={kpi.id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-2 font-medium">{kpi.id}</td>
                                        <td className="px-4 py-2">{kpi.five_year_plan?.five_year_plan_name ? truncateText(kpi.five_year_plan.five_year_plan_name, 4) : ''}</td>
                                        <td className="px-4 py-2">{kpi.objective_id?.objective ? truncateText(kpi.objective_id.objective, 3) : ''}</td>
                                        <td className="px-4 py-2">{kpi.keyresult_id?.key_result ? truncateText(kpi.keyresult_id.key_result, 3) : ''}</td>
                                        <td className="px-4 py-2">{truncateText(kpi.kpi, 3)}</td>
                                        <td className="px-4 py-2">{truncateText(kpi.kpi_desc, 3)}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-3">
                                            <Link href={route('kpis.edit', kpi.id)}>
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
                                                onClick={() => handleDelete(kpi.id)}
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

