"use client";

import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SubMenuForm({
    authUserId,
    submenu,
    menus,
}: {
    authUserId: number,
    submenu: { sub_menu_id?: number, menu_id?: number, sub_menu_label?: string } | null,
    menus: Array<{ menu_id: number, menu_label: string }>
}) {
    const { data, setData, post, put, processing, errors } = useForm({
        menu_id: submenu?.menu_id || '',
        sub_menu_label: submenu?.sub_menu_label || '',
        created_by: authUserId
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (submenu && submenu.sub_menu_id) {
            put(route('submenus.update', { submenu: submenu.sub_menu_id }), {
                ...data,
            });
        } else {
            post(route('submenus.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={submenu ? "Edit SubMenu" : "Create SubMenu"} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                {/* <div className="flex justify-end">
                    <Link href={route('submenus.index')} className="text-indigo-500 underline">
                        Back to SubMenus
                    </Link>
                </div> */}
                <div className="p-4 rounded-xl flex justify-center">
                    <form className="flex flex-col gap-6 w-full max-w-md" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="sub_menu_label">SubMenu Label</Label>
                                <Input
                                    id="sub_menu_label"
                                    type="text"
                                    required
                                    maxLength={100}
                                    value={data.sub_menu_label}
                                    onChange={(e) => setData('sub_menu_label', e.target.value)}
                                    placeholder="Enter submenu label"
                                    disabled={processing}
                                />
                                <InputError message={errors.sub_menu_label} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="menu_id">Select Menu</Label>
                                <select
                                    id="menu_id"
                                    value={data.menu_id}
                                    onChange={(e) => setData('menu_id', e.target.value)}
                                    className="rounded border px-3 py-2 text-sm"
                                    disabled={processing}
                                >
                                    <option value="">Select Menu</option>
                                    {menus.map((menu) => (
                                        <option key={menu.menu_id} value={menu.menu_id}>
                                            {menu.menu_label}
                                        </option>
                                    ))}
                                </select>
                                <InputError message={errors.menu_id} />
                            </div>
                            <div className="flex gap-4 mt-2">
                                <div className="w-1/2">
                                    <Button
                                        type="submit"
                                        className="rounded-full text-xs py-1.5 h-8 w-full"
                                        disabled={processing || !data.menu_id || !data.sub_menu_label}
                                    >
                                        {processing
                                            ? (submenu ? 'Updating...' : 'Creating...')
                                            : (submenu ? 'Update' : 'Create')}
                                    </Button>
                                </div>
                                <div className="w-1/2">
                                    <Link href={route('submenus.index')}>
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
