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
        title: 'Department List',
        href: '/departments',
    },
];

interface Department {
    department_id: number;
    department_name: string;
    phone_no: string;
    email: string;
}

interface DepartmentsProps {
    departments: Department[];
}

export default function Departments(props: DepartmentsProps) {

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this department?")) {
            router.delete(route('departments.destroy', id), {
                onSuccess: () => {
                    console.log("Department deleted successfully.");
                },
                onError: (errors) => {
                    console.error("Delete Error:", errors);
                }
            });
        }
    };

    return (
        <AppLayout>
            <Head title="Department List" />
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Departments</h1>
                    <Link href={route('departments.create')}>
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
                                <th className="px-4 py-2 text-left text-sm font-medium">Department Name</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Phone Number</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Email</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {props.departments.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="text-center text-gray-500 px-4 py-6">
                                        No departments found.
                                    </td>
                                </tr>
                            ) : (
                                props.departments.map((department: Department) => (
                                    <tr key={department.department_id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-2 font-medium">{department.department_id}</td>
                                        <td className="px-4 py-2">{department.department_name}</td>
                                        <td className="px-4 py-2">{department.phone_no}</td>
                                        <td className="px-4 py-2">{department.email}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-3">
                                            <Link href={route('departments.edit', department.department_id)}>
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
                                                onClick={() => handleDelete(department.department_id)}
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