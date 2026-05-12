"use client";

import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface Agency {
    id: number;
    agency_name: string;
    created_at: string;
    updated_at: string;
}

interface AgenciesFormProps {
    authUserId: number;
    agency?: Agency | null;
}

export default function AgenciesForm({ authUserId, agency }: AgenciesFormProps) {
    const { data, setData, post, put, processing, errors } = useForm({
        agency_name: agency?.agency_name || '',
        created_by: authUserId
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (agency && agency.id) {
            put(route('agencies.update', { agency: agency.id }), {
                ...data,
            });
        } else {
            post(route('agencies.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={agency ? "Edit Agency" : "Create Agency"} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="p-4 rounded-xl flex justify-center">
                    <form className="flex flex-col gap-6 w-full max-w-md" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="agency_name">Agency Name</Label>
                                <Input
                                    id="agency_name"
                                    type="text"
                                    required
                                    maxLength={255}
                                    value={data.agency_name}
                                    onChange={(e) => setData('agency_name', e.target.value)}
                                    placeholder="Enter agency name"
                                    disabled={processing}
                                />
                                <InputError message={errors.agency_name} />
                            </div>
                            <div className="flex gap-4 mt-2">
                                <div className="w-1/2">
                                    <Button
                                        type="submit"
                                        className="rounded-full text-xs py-1.5 h-8 w-full"
                                        disabled={processing || !data.agency_name}
                                    >
                                        {processing
                                            ? (agency ? 'Updating...' : 'Creating...')
                                            : (agency ? 'Update' : 'Create')}
                                    </Button>
                                </div>
                                <div className="w-1/2">
                                    <Link href={route('agencies.index')}>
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