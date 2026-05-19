import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Shield, ChevronLeft, Save } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Permissions',
        href: '/permissions',
    },
    {
        title: 'Form',
        href: '#',
    },
];

export default function PermissionForm({ authUserId, permission, roles, menus, subMenus }: any) {
    const { data, setData, post, put, processing, errors } = useForm({
        role_id: permission?.role_id ? String(permission.role_id) : '',
        menu_id: permission?.menu_id ? String(permission.menu_id) : '',
        sub_menu_id: permission?.sub_menu_id ? String(permission.sub_menu_id) : '',
        permission_add: permission?.permission_add || true,
        permission_edit: permission?.permission_edit || true,
        permission_view: permission?.permission_view || true,
        created_by: authUserId
    });

    const filteredSubMenus = subMenus.filter(
        (subMenu: any) => String(subMenu.menu_id) === data.menu_id
    );

    const handleMenuChange = (value: string) => {
        setData('menu_id', value);
        setData('sub_menu_id', '');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (permission?.role_permission_id) {
            put(route('permissions.update', permission.role_permission_id));
        } else {
            post(route('permissions.store'));
        }
    };

    return (
        <AppLayout>
            <Head title={permission ? "Edit Permission" : "Create Permission"} />

            <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-100 rounded-lg">
                            <Shield className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                {permission ? "Edit Permission Entry" : "Create New Permission"}
                            </h1>
                            <p className="text-sm text-gray-500">
                                Individual permission management for legacy support.
                            </p>
                        </div>
                    </div>
                    <Link
                        href={route('permissions.index')}
                        className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4 mr-1" />
                        Back to list
                    </Link>
                </div>

                <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
                    <form className="p-8 space-y-8" onSubmit={handleSubmit}>
                        <div className="grid gap-8">
                            {/* Role Selector */}
                            <div className="space-y-2">
                                <Label htmlFor="role_id" className="text-sm font-bold text-gray-700">System Role</Label>
                                <Select
                                    value={data.role_id}
                                    onValueChange={(value) => setData('role_id', value)}
                                >
                                    <SelectTrigger id="role_id" className="w-full h-11 border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-all">
                                        <SelectValue placeholder="Select a role..." />
                                    </SelectTrigger>
                                    <SelectContent className="z-50">
                                        {roles.map((role: any) => (
                                            <SelectItem key={role.role_id} value={String(role.role_id)}>
                                                {role.role_name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.role_id} />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Menu Selector */}
                                <div className="space-y-2">
                                    <Label htmlFor="menu_id" className="text-sm font-bold text-gray-700">Module / Menu</Label>
                                    <Select
                                        value={data.menu_id}
                                        onValueChange={handleMenuChange}
                                    >
                                        <SelectTrigger id="menu_id" className="w-full h-11 border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-all">
                                            <SelectValue placeholder="Select menu..." />
                                        </SelectTrigger>
                                        <SelectContent className="z-50 max-h-60">
                                            {menus.map((menu: any) => (
                                                <SelectItem key={menu.menu_id} value={String(menu.menu_id)}>
                                                    {menu.menu_label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.menu_id} />
                                </div>

                                {/* Sub Menu Selector */}
                                <div className="space-y-2">
                                    <Label htmlFor="sub_menu_id" className="text-sm font-bold text-gray-700">Sub-Menu (Optional)</Label>
                                    <Select
                                        value={data.sub_menu_id}
                                        onValueChange={(value) => setData('sub_menu_id', value)}
                                        disabled={!data.menu_id}
                                    >
                                        <SelectTrigger id="sub_menu_id" className={`w-full h-11 border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-all ${!data.menu_id ? 'bg-gray-50 cursor-not-allowed' : ''}`}>
                                            <SelectValue placeholder={data.menu_id ? "Direct access or Sub-menu" : "First select a menu"} />
                                        </SelectTrigger>
                                        <SelectContent className="z-50">
                                            <SelectItem value="">Full Menu Access (No Sub-menu)</SelectItem>
                                            {filteredSubMenus.map((subMenu: any) => (
                                                <SelectItem key={subMenu.sub_menu_id} value={String(subMenu.sub_menu_id)}>
                                                    {subMenu.sub_menu_label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.sub_menu_id} />
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                            <p className="text-xs text-gray-500 max-w-[250px]">
                                We recommend using the <Link href={route('role.to.permission.new', data.role_id || 1)} className="text-indigo-600 font-semibold hover:underline">Bulk Editor</Link> for better experience.
                            </p>
                            <div className="flex gap-4">
                                <Link
                                    href={route('permissions.index')}
                                    className="px-6 py-2.5 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-all"
                                >
                                    Cancel
                                </Link>
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="px-8 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition-all flex items-center gap-2"
                                >
                                    <Save className="w-4 h-4" />
                                    {processing ? 'Processing...' : (permission ? 'Update Permission' : 'Create Permission')}
                                </Button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
