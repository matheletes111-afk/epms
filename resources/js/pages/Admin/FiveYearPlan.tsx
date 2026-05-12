import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Button } from "@/components/ui/button";
import { router } from '@inertiajs/react';
import { Pencil, Trash, Plus } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Fiveyearplan List',
        href: '/settings/appearance',
    },
];

interface FiveYearPlan {
    five_year_plan_id: number;
    five_year_plan_name: string;
    start_date: string;
    end_date: string;
}

interface FiveYearPlanProps {
    obj: FiveYearPlan[];
}

export default function FiveYearPlan(props: FiveYearPlanProps) {

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this item?")) {
            router.delete(route('five-year-plans.destroy', id), {
                onSuccess: () => {
                    console.log("Deleted Successfully");
                },
                onError: (errors) => {
                    console.error("Delete Error:", errors);
                }
            });
        }
    };




    return (
        <AppLayout>
            <Head title="Fiveyearplan List" />
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Five Year Plans</h1>
                    <Link href={route('five-year-plans.create')}>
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
                                <th className="px-4 py-2 text-left text-sm font-medium w-[80px]">ID</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Five Year Plan</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Start Date</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">End Date</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {props.obj.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="text-center text-gray-500 px-4 py-6">
                                        No Five Year Plans found.
                                    </td>
                                </tr>
                            ) : (
                                props.obj.map((plan: FiveYearPlan, idx) => (
                                    <tr key={plan.five_year_plan_id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-2 font-semibold">{plan.five_year_plan_id}</td>
                                        <td className="px-4 py-2">{plan.five_year_plan_name}</td>
                                        <td className="px-4 py-2">{plan.start_date}</td>
                                        <td className="px-4 py-2 text-right">{plan.end_date}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-3">
                                            <Link href={route('five-year-plans.edit', plan.five_year_plan_id)}>
                                                <button
                                                    aria-label="Edit"
                                                    className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                    type="button"
                                                >
                                                    <Pencil className="w-4 h-4 text-gray-700" />
                                                </button>
                                            </Link>
                                            <button
                                                aria-label="Delete"
                                                onClick={() => handleDelete(plan.five_year_plan_id)}
                                                className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                type="button"
                                            >
                                                <Trash className="w-4 h-4 text-gray-700" />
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

