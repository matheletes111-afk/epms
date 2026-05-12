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
        title: 'Create Designation',
        href: '/designations/create',
    },
];

export default function DesignationForm({ designation }: { designation: { designation_id?: number, designation_name?: string, designation_description?: string } | null }) {
    const { data, setData, post, put, processing, errors } = useForm({
        designation_name: designation?.designation_name || '',
        designation_description: designation?.designation_description || ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (designation && designation.designation_id) {
            put(route('designations.update', { designation: designation.designation_id }), {
                ...data,
            });
        } else {
            post(route('designations.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={designation ? "Edit Designation" : "Create Designation"} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                {/* <div className="flex justify-end">
                    <Link href={route('designations.index')} className='text-indigo-500 underline'>
                        Back to Designations
                    </Link>
                </div> */}
                <div className="p-4 rounded-xl flex justify-center">
                    <form className="flex flex-col gap-6 w-full max-w-md" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="designation_name">Designation Name</Label>
                                <Input
                                    id="designation_name"
                                    type="text"
                                    required
                                    maxLength={100}
                                    value={data.designation_name}
                                    onChange={(e) => setData('designation_name', e.target.value)}
                                    placeholder="Enter designation name"
                                    disabled={processing}
                                />
                                <InputError message={errors.designation_name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="designation_description">Description</Label>
                                <Input
                                    id="designation_description"
                                    type="text"
                                    value={data.designation_description}
                                    onChange={(e) => setData('designation_description', e.target.value)}
                                    placeholder="Enter designation description"
                                    disabled={processing}
                                    maxLength={500}
                                />
                                <InputError message={errors.designation_description} />
                            </div>

                            <div className="flex gap-4 mt-2">
                                <div className="w-1/2">
                                    <Button
                                        type="submit"
                                        className="rounded-full text-xs py-1.5 h-8 w-full"
                                        disabled={processing || !data.designation_name}
                                    >
                                        {processing
                                            ? (designation ? 'Updating...' : 'Creating...')
                                            : (designation ? 'Update' : 'Create')}
                                    </Button>
                                </div>
                                <div className="w-1/2">
                                    <Link href={route('designations.index')}>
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