"use client";

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create Department',
        href: '/departments/create',
    },
];

export default function DepartmentCreate({ department }: { department: { department_id: number, department_name: string, phone_no: string, email: string } | null }) {
    const { data, setData, post, put, processing, errors } = useForm({
        department_name: department?.department_name || '',
        phone_no: department?.phone_no || '',
        email: department?.email || ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (department && department.department_id) {
            put(route('departments.update', { department: department.department_id }), {
                ...data,
            });
        } else {
            post(route('departments.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={department ? "Edit Department" : "Create Department"} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                {/* <div className="flex justify-end">
                    <Link href={route('departments.index')} className='text-indigo-500 underline'>Back to Departments</Link>
                </div> */}
                <div className="p-4 rounded-xl flex justify-center">
                    <form className="flex flex-col gap-6 w-full max-w-md" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="department_name">Department Name</Label>
                                <Input
                                    id="department_name"
                                    type="text"
                                    required
                                    value={data.department_name}
                                    onChange={(e) => setData('department_name', e.target.value)}
                                    placeholder="Enter department name"
                                    disabled={processing}
                                />
                                <InputError message={errors.department_name} />
                            </div>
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
                            <div className="flex gap-4 mt-2">
                                <div className="w-1/2">
                                    <Button
                                        type="submit"
                                        className="rounded-full text-xs py-1.5 h-8 w-full"
                                        disabled={processing || !data.department_name || !data.phone_no || !data.email}
                                    >
                                        {processing
                                            ? (department ? 'Updating...' : 'Creating...')
                                            : (department ? 'Update' : 'Create')}
                                    </Button>
                                </div>
                                <div className="w-1/2">
                                    <Link href={route('departments.index')}>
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