"use client";

import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function MenuForm({ authUserId, menu }: { authUserId: number, menu: { menu_id?: number, menu_label?: string } | null }) {
    const { data, setData, post, put, processing, errors } = useForm({
        menu_label: menu?.menu_label || '',
        created_by: authUserId
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (menu && menu.menu_id) {
            put(route('menus.update', { menu: menu.menu_id }), {
                ...data,
            });
        } else {
            post(route('menus.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={menu ? "Edit Menu" : "Create Menu"} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                {/* <div className="flex justify-end">
                    <Link href={route('menus.index')} className="text-indigo-500 underline">
                        Back to Menus
                    </Link>
                </div> */}
                <div className="p-4 rounded-xl flex justify-center">
                    <form className="flex flex-col gap-6 w-full max-w-md" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="menu_label">Menu Label</Label>
                                <Input
                                    id="menu_label"
                                    type="text"
                                    required
                                    maxLength={100}
                                    value={data.menu_label}
                                    onChange={(e) => setData('menu_label', e.target.value)}
                                    placeholder="Enter menu label"
                                    disabled={processing}
                                />
                                <InputError message={errors.menu_label} />
                            </div>
                            <div className="flex gap-4 mt-2">
                                <div className="w-1/2">
                                    <Button
                                        type="submit"
                                        className="rounded-full text-xs py-1.5 h-8 w-full"
                                        disabled={processing || !data.menu_label}
                                    >
                                        {processing
                                            ? (menu ? 'Updating...' : 'Creating...')
                                            : (menu ? 'Update' : 'Create')}
                                    </Button>
                                </div>
                                <div className="w-1/2">
                                    <Link href={route('menus.index')}>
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
