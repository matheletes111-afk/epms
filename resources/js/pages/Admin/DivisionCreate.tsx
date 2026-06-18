"use client";

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronDown } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from '@/components/ui/dropdown-menu';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Division List',
        href: '/admin/divisions',
    },
    {
        title: 'Create Division',
        href: '/admin/divisions/create',
    },
];

interface Department {
    department_id: number;
    department_name: string;
}

interface Division {
    division_id?: number;
    department_id?: number;
    division_name?: string;
    phone_no?: string;
    email?: string;
}

export default function DivisionForm({ division, departments, authUserId }: { division?: Division, departments: Department[], authUserId: number }) {
    const { data, setData, post, put, processing, errors } = useForm({
        department_id: division?.department_id || '',
        division_name: division?.division_name || '',
        phone_no: division?.phone_no || '',
        email: division?.email || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const payload: Record<string, unknown> = division && division.division_id
            ? {
                ...data,
                modified_by: authUserId,
                modified_on: new Date().toISOString(),
            }
            : {
                ...data,
                created_by: authUserId,
                created_on: new Date().toISOString(),
            };
        if (division && division.division_id) {
            put(route('admin.divisions.update', division.division_id), payload);
        } else {
            post(route('admin.divisions.store'), payload);
        }
    };

    return (
        <AppLayout>
            <Head title={division ? "Edit Division" : "Create Division"} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex justify-end">
                    <Link href={route('admin.divisions.index')} className='text-indigo-500 underline'>Back to Divisions</Link>
                </div>
                <div className="p-4 rounded-xl flex justify-center">
                    <form className="flex flex-col gap-6 w-full max-w-md" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            {/* Department Dropdown */}
                            <div className="grid gap-2">
                                <Label htmlFor="department_id">Select Department</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing} className="w-full justify-between text-left">
                                            {departments.find(department => department.department_id === data.department_id)?.department_name || 'Department / Departmental Division'}
                                            <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {departments.map((department) => (
                                            <DropdownMenuItem
                                                key={department.department_id}
                                                onSelect={() => setData('department_id', department.department_id)}
                                            >
                                                {department.department_name}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.department_id} />
                            </div>
                            {/* Division Name */}
                            <div className="grid gap-2">
                                <Label htmlFor="division_name">Division Name</Label>
                                <Input
                                    id="division_name"
                                    type="text"
                                    required
                                    value={data.division_name}
                                    onChange={(e) => setData('division_name', e.target.value)}
                                    placeholder="Enter division name"
                                    disabled={processing}
                                />
                                <InputError message={errors.division_name} />
                            </div>
                            {/* Phone Number */}
                            <div className="grid gap-2">
                                <Label htmlFor="phone_no">Phone Number</Label>
                                <Input
                                    id="phone_no"
                                    type="text"
                                    required
                                    value={data.phone_no}
                                    onChange={(e) => setData('phone_no', e.target.value)}
                                    placeholder="Enter phone number"
                                    disabled={processing}
                                />
                                <InputError message={errors.phone_no} />
                            </div>
                            {/* Email */}
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="Enter email"
                                    disabled={processing}
                                />
                                <InputError message={errors.email} />
                            </div>
                            {/* Buttons */}
                            <div className="flex gap-4 mt-2">
                                <div className="w-1/2">
                                    <Button
                                        type="submit"
                                        className="rounded-full text-xs py-1.5 h-8 w-full"
                                        disabled={processing || !data.department_id || !data.division_name || !data.phone_no || !data.email}
                                    >
                                        {processing
                                            ? (division ? 'Updating...' : 'Creating...')
                                            : (division ? 'Update' : 'Create')}
                                    </Button>
                                </div>
                                <div className="w-1/2">
                                    <Link href={route('admin.divisions.index')}>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            className="rounded-full text-xs py-1.5 h-8 w-full"
                                            disabled={processing}
                                        >
                                            Cancel
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}