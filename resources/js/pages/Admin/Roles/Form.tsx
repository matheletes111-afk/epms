"use client";

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create Role',
        href: '/roles/create',
    },
];

export default function RoleForm({ authUserId, role }) {
    const { data, setData, post, put, processing, errors } = useForm({
        role_name: role?.role_name || '',
        role_description: role?.role_description || '',
        created_by: authUserId
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (role && role.role_id) {
            put(route('roles.update', { role: role.role_id }), {
                ...data,
            });
        } else {
            post(route('roles.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={role ? "Edit Role" : "Create Role"} />
            <div className="flex flex-col gap-4 p-4">
                <div className="flex justify-end">
                    <Link href={route('permissions.index')} className="text-indigo-500 underline">
                        Back to Roles
                    </Link>
                </div>

                <div className="flex justify-center">
                    <div className="w-full max-w-3xl border rounded-xl p-6 shadow-md bg-white dark:bg-gray-900">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="role_name">Role Name</Label>
                                    <Input
                                        id="role_name"
                                        type="text"
                                        required
                                        maxLength={100}
                                        value={data.role_name}
                                        onChange={(e) => setData('role_name', e.target.value)}
                                        placeholder="Enter role name"
                                        disabled={processing}
                                    />
                                    <InputError message={errors.role_name} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="role_description">Description</Label>
                                    <Textarea
                                        id="role_description"
                                        value={data.role_description}
                                        onChange={(e) => setData('role_description', e.target.value)}
                                        placeholder="Enter role description"
                                        disabled={processing}
                                        maxLength={500}
                                        rows={4}
                                    />
                                    <InputError message={errors.role_description} />
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full"
                                    disabled={processing}
                                >
                                    {processing ? (
                                        role ? 'Updating...' : 'Creating...'
                                    ) : (
                                        role ? 'Update Role' : 'Create Role'
                                    )}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
