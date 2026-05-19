import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ListTree, ChevronLeft, Save, Layout } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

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
        menu_id: submenu?.menu_id ? String(submenu.menu_id) : '',
        sub_menu_label: submenu?.sub_menu_label || '',
        created_by: authUserId
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (submenu && submenu.sub_menu_id) {
            put(route('submenus.update', { submenu: submenu.sub_menu_id }));
        } else {
            post(route('submenus.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={submenu ? "Edit Sub-Menu" : "Create Sub-Menu"} />

            <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-100 rounded-lg">
                            <ListTree className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                {submenu ? "Edit Sub-Menu" : "Create New Sub-Menu"}
                            </h1>
                            <p className="text-sm text-gray-500">
                                Define second-level navigation items and assign them to a module.
                            </p>
                        </div>
                    </div>
                    <Link
                        href={route('submenus.index')}
                        className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4 mr-1" />
                        Back to list
                    </Link>
                </div>

                <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
                    <form className="p-8 space-y-8" onSubmit={handleSubmit}>
                        <div className="space-y-6">
                            {/* Parent Menu Selector */}
                            <div className="space-y-2">
                                <Label htmlFor="menu_id" className="text-sm font-bold text-gray-700">Parent Module</Label>
                                <Select
                                    value={data.menu_id}
                                    onValueChange={(value) => setData('menu_id', value)}
                                >
                                    <SelectTrigger id="menu_id" className="w-full h-11 border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-all">
                                        <div className="flex items-center gap-2">
                                            <Layout className="w-4 h-4 text-gray-400" />
                                            <SelectValue placeholder="Select parent module..." />
                                        </div>
                                    </SelectTrigger>
                                    <SelectContent className="z-50">
                                        {menus.map((menu) => (
                                            <SelectItem key={menu.menu_id} value={String(menu.menu_id)}>
                                                {menu.menu_label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.menu_id} />
                            </div>

                            {/* Sub-Menu Label */}
                            <div className="space-y-2">
                                <Label htmlFor="sub_menu_label" className="text-sm font-bold text-gray-700">Sub-Menu Label</Label>
                                <Input
                                    id="sub_menu_label"
                                    type="text"
                                    required
                                    maxLength={100}
                                    value={data.sub_menu_label}
                                    onChange={(e) => setData('sub_menu_label', e.target.value)}
                                    placeholder="e.g. User List, General Settings, Reports"
                                    className="h-11 border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                    disabled={processing}
                                />
                                <InputError message={errors.sub_menu_label} />
                            </div>
                        </div>

                        <div className="pt-6 border-t border-gray-100 flex items-center justify-end gap-4">
                            <Link
                                href={route('submenus.index')}
                                className="px-6 py-2.5 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-all"
                            >
                                Cancel
                            </Link>
                            <Button
                                type="submit"
                                disabled={processing || !data.menu_id || !data.sub_menu_label}
                                className="px-8 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition-all flex items-center gap-2"
                            >
                                <Save className="w-4 h-4" />
                                {processing ? 'Processing...' : (submenu ? 'Update Sub-Menu' : 'Create Sub-Menu')}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
