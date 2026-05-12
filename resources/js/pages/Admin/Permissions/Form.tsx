"use client";

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create Permission',
        href: '/permissions/create',
    },
];

export default function PermissionForm({ authUserId, permission, roles, menus, subMenus }) {
    const { data, setData, post, put, processing, errors } = useForm({
        role_id: permission?.role_id || '',
        menu_id: permission?.menu_id || '',
        sub_menu_id: permission?.sub_menu_id || '',
        permission_add: permission?.permission_add || false,
        permission_edit: permission?.permission_edit || false,
        permission_view: permission?.permission_view || false,
        created_by: authUserId
    });

    const filteredSubMenus = subMenus.filter(
        subMenu => subMenu.menu_id === data.menu_id
    );

    const handleMenuChange = (value) => {
        setData('menu_id', value);

        const currentSubMenuValid = filteredSubMenus.some(
            subMenu => subMenu.sub_menu_id === data.sub_menu_id
        );

        if (!currentSubMenuValid) {
            setData('sub_menu_id', '');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (permission?.role_permission_id) {
            put(route('permissions.update', permission.role_permission_id), data);
        } else {
            post(route('permissions.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={permission ? "Edit Permission" : "Create Permission"} />
            <div className="flex flex-col gap-4 p-4 w-full max-w-3xl mx-auto">
                <div className="flex justify-end">
                    <Link href={route('permissions.index')} className='text-indigo-500 underline'>
                        Back to Permissions
                    </Link>
                </div>
                <div className="border relative flex-2 overflow-hidden rounded-xl border-sidebar-border/70 dark:border-sidebar-border">
                    <form className="flex flex-col gap-6 p-6" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            {/* Role Selector */}
                            <div className="grid gap-2">
                                <Label htmlFor="role_id">Role</Label>
                                <Select
                                    value={data.role_id}
                                    onValueChange={(value) => setData('role_id', value)}
                                >
                                    <SelectTrigger id="role_id">
                                        <SelectValue placeholder="Select Role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {roles.map((role) => (
                                            <SelectItem key={role.role_id} value={String(role.role_id)}>
                                                {role.role_name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.role_id} />
                            </div>

                            {/* Menu Selector */}
                            <div className="grid gap-2">
                                <Label htmlFor="menu_id">Menu</Label>
                                <Select
                                    value={data.menu_id}
                                    onValueChange={handleMenuChange}
                                >
                                    <SelectTrigger id="menu_id">
                                        <SelectValue placeholder="Select Menu" />
                                    </SelectTrigger>
                                    <SelectContent className="z-50 overflow-y-auto" style={{ maxHeight: '250px' }}>
                                        {menus.map((menu) => (
                                            <SelectItem key={menu.menu_id} value={String(menu.menu_id)}>
                                                {menu.menu_label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.menu_id} />
                            </div>

                            {/* Sub Menu Selector */}
                            <div className="grid gap-2">
                                <Label htmlFor="sub_menu_id">Sub Menu</Label>
                                <Select
                                    value={data.sub_menu_id}
                                    onValueChange={(value) => setData('sub_menu_id', value)}
                                    disabled={!data.menu_id}
                                >
                                    <SelectTrigger id="sub_menu_id">
                                        <SelectValue placeholder={data.menu_id ? "Select Sub Menu" : "First select a Menu"} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {filteredSubMenus.length > 0 ? (
                                            filteredSubMenus.map((subMenu) => (
                                                <SelectItem key={subMenu.sub_menu_id} value={String(subMenu.sub_menu_id)}>
                                                    {subMenu.sub_menu_label}
                                                </SelectItem>
                                            ))
                                        ) : (
                                            <div className="text-muted-foreground px-2 py-1.5 text-sm">
                                                No submenus available for this menu
                                            </div>
                                        )}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.sub_menu_id} />
                            </div>

                            {/* Permission Checkboxes */}
                            {/*<div className="grid gap-4">
                                <Label>Permissions</Label>
                                <div className="flex items-center gap-6 flex-wrap">
                                    <div className="flex items-center gap-2">
                                        <Checkbox
                                            id="permission_view"
                                            checked={data.permission_view}
                                            onCheckedChange={(checked) => setData('permission_view', !!checked)}
                                        />
                                        <Label htmlFor="permission_view">View</Label>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Checkbox
                                            id="permission_add"
                                            checked={data.permission_add}
                                            onCheckedChange={(checked) => setData('permission_add', !!checked)}
                                        />
                                        <Label htmlFor="permission_add">Add</Label>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Checkbox
                                            id="permission_edit"
                                            checked={data.permission_edit}
                                            onCheckedChange={(checked) => setData('permission_edit', !!checked)}
                                        />
                                        <Label htmlFor="permission_edit">Edit</Label>
                                    </div>
                                </div>
                            </div>
*/}
                            
                        </div>

                        <div className="flex justify-end">
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Processing...' : (permission ? 'Update' : 'Create')}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
