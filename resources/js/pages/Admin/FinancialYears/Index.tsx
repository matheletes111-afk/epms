import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button";
import { router } from '@inertiajs/react';
import { Pencil, Trash, Plus } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Financial Year List',
        href: '/admin/financial-years',
    },
];

export default function FinancialYears({ financialYears }) {

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this financial year?")) {
            router.delete(route('admin.financial-years.destroy', id), {
                onSuccess: () => {
                    console.log("Financial year deleted successfully.");
                },
                onError: (errors) => {
                    console.error("Delete Error:", errors);
                }
            });
        }
    };

    return (
        <AppLayout>
            <Head title="Financial Year List" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex justify-end">
                    <Link href={route('admin.financial-years.create')}>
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
                                <th className="px-4 py-2 text-left text-sm font-medium">Financial Year</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Start Date</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">End Date</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Remarks</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {financialYears.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="text-center text-gray-500 px-4 py-6">
                                        No financial years found.
                                    </td>
                                </tr>
                            ) : (
                                financialYears.map((financialYear) => (
                                    <tr key={financialYear.fiscal_year_id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-2 font-semibold">{financialYear.fiscal_year_id}</td>
                                        <td className="px-4 py-2">{financialYear.five_year_plan.five_year_plan_name}</td>
                                        <td className="px-4 py-2">{financialYear.fiscal_year}</td>
                                        <td className="px-4 py-2">{financialYear.start_date}</td>
                                        <td className="px-4 py-2">{financialYear.end_date}</td>
                                        <td className="px-4 py-2">{financialYear.remarks}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-3">
                                            <Link href={route('admin.financial-years.edit', financialYear.fiscal_year_id)}>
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
                                                onClick={() => handleDelete(financialYear.fiscal_year_id)}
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