import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Trash, Plus, ChevronDown, ChevronRight,Network } from "lucide-react";
import { useState } from "react";
import React from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Permission List',
        href: '/permissions',
    },
];

interface Permission {
    role_id: number;
    role_permission_id: number;
    role: Role;
    menu?: { menu_label: string };
    sub_menu?: { sub_menu_label: string };
}

interface Role {
    role_id: number;
    role_name: string;
}

interface PermissionsProps {
    permissions: Permission[];
    rolesWithOutPermissions: Role[];
}

export default function Permissions({ permissions, rolesWithOutPermissions }: PermissionsProps) {
    const [expandedRoles, setExpandedRoles] = useState<Record<number, boolean>>({});

    // Group permissions by role
    const groupedPermissions: Record<number, { role: Role; permissions: Permission[] }> = permissions.reduce(
        (acc: Record<number, { role: Role; permissions: Permission[] }>, permission: Permission) => {
            const roleId = permission.role_id;
            if (!acc[roleId]) {
                acc[roleId] = {
                    role: permission.role,
                    permissions: []
                };
            }
            acc[roleId].permissions.push(permission);
            return acc;
        },
        {}
    );

    const toggleRole = (roleId: number) => {
        setExpandedRoles(prev => ({
            ...prev,
            [roleId]: !prev[roleId]
        }));
    };

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this permission?")) {
            router.delete(route('permissions.destroy', id));
        }
    };

    const handleDeleteRole = (id: number) => {
        if (confirm("Are you sure you want to delete this role?")) {
            router.delete(route('roles.destroy', id));
        }
    };

    return (
        <AppLayout>
            <Head title="Permission List" />
            <div className="p-6 space-y-4">
               <div className="flex justify-end gap-4">
    {/* ADD Role Button */}
    <Link href={route('roles.create')}>
        <button
            className="inline-flex items-center justify-center rounded p-2 border border-gray-200 bg-white hover:bg-gray-100 transition"
            aria-label="Create Role"
            type="button"
            style={{
                backgroundColor: 'transparent',
                border: 'none',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
            }}
        >
            <div
                style={{
                    backgroundColor: '#1D4ED8', // Tailwind blue-700
                    borderRadius: '50%',
                    width: '32px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '20px',
                    fontWeight: 'bold',
                }}
            >
                +
            </div>
            <span
                style={{
                    color: '#1D4ED8',
                    fontWeight: '500',
                    fontSize: '14px',
                }}
            >
                ADD ROLE
            </span>
        </button>
    </Link>

    {/* ADD Permission Button */}
    <Link href={route('permissions.create')}>
        <button
            className="inline-flex items-center justify-center rounded p-2 border border-gray-200 bg-white hover:bg-gray-100 transition"
            aria-label="Create Permission"
            type="button"
            style={{
                backgroundColor: 'transparent',
                border: 'none',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
            }}
        >
            {/*<div
                style={{
                    backgroundColor: '#1D4ED8',
                    borderRadius: '50%',
                    width: '32px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '20px',
                    fontWeight: 'bold',
                }}
            >
                +
            </div>*/}
            {/*<span
                style={{
                    color: '#1D4ED8',
                    fontWeight: '500',
                    fontSize: '14px',
                }}
            >
                ADD PERMISSION
            </span>*/}
        </button>
    </Link>
</div>

                <div className="overflow-x-auto bg-white shadow rounded">
                    <table className="min-w-full divide-y divide-gray-200">
                        <caption className="text-gray-500 text-sm pb-2 text-left px-4 pt-4">
                            A list of permissions grouped by role.
                        </caption>
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 text-left text-sm font-medium">Role</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Total Permissions</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Object.values(groupedPermissions).map(({ role, permissions }) => (
                                <React.Fragment key={role.role_id}>
                                    <tr>
                                        <td className="px-4 py-2">
                                            <button
                                                type="button"
                                                onClick={() => toggleRole(role.role_id)}
                                                className="flex items-center gap-2 focus:outline-none"
                                            >
                                                {expandedRoles[role.role_id] ? (
                                                    <ChevronDown className="h-4 w-4" />
                                                ) : (
                                                    <ChevronRight className="h-4 w-4" />
                                                )}
                                                {role.role_name}
                                            </button>
                                        </td>
                                        <td className="px-4 py-2">{permissions.length}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-2">
                                            <Link href={route('roles.edit', permissions[0].role_id)}>
                                                <button
                                                    aria-label="Edit Role"
                                                    className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                    type="button"
                                                >
                                                    <Pencil className="w-4 h-4 text-gray-500" />
                                                </button>
                                            </Link>

                                            <Link href={route('role.to.permission.new', permissions[0].role_id)}>
                                                <button
                                                    aria-label="Permission"
                                                    className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                    type="button"
                                                >
                                                    <Network className="w-4 h-4 text-gray-500" />
                                                </button>
                                            </Link>



                                            <button
                                                aria-label="Delete Role"
                                                onClick={() => handleDeleteRole(permissions[0].role_id)}
                                                className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                type="button"
                                            >
                                                <Trash className="w-4 h-4 text-gray-500" />
                                            </button>
                                        </td>
                                    </tr>
                                    {expandedRoles[role.role_id] && permissions.map((permission) => (
                                        <tr key={permission.role_permission_id} className="bg-gray-50">
                                            <td className="pl-12 py-2">
                                                {permission.menu?.menu_label}
                                                {permission.sub_menu && ` > ${permission.sub_menu.sub_menu_label}`}
                                            </td>
                                            <td className="py-2"></td>
                                            <td className="py-2 flex justify-end space-x-2">
                                                <Link href={route('permissions.edit', permission.role_permission_id)}>
                                                    <button
                                                        aria-label="Edit Permission"
                                                        className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                        type="button"
                                                    >
                                                        <Pencil className="w-4 h-4 text-gray-500" />
                                                    </button>
                                                </Link>

                                                

                                                

                                                <button
                                                    aria-label="Delete Permission"
                                                    onClick={() => handleDelete(permission.role_permission_id)}
                                                    className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                    type="button"
                                                >
                                                    <Trash className="w-4 h-4 text-gray-500" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </React.Fragment>
                            ))}
                            {rolesWithOutPermissions.map((role) => (
                                <tr key={role.role_id}>
                                    <td className="px-4 py-2">{role.role_name}</td>
                                    <td className="px-4 py-2">0</td>
                                    <td className="px-4 py-2 flex justify-end space-x-2">
                                        <Link href={route('roles.edit', role.role_id)}>
                                            <button
                                                aria-label="Edit Role"
                                                className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                type="button"
                                            >
                                                <Pencil className="w-4 h-4 text-gray-500" />
                                            </button>
                                        </Link>

                                        <Link href={route('role.to.permission.new', role.role_id)}>
                                                <button
                                                    aria-label="Permission"
                                                    className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                    type="button"
                                                >
                                                    <Network className="w-4 h-4 text-gray-500" />
                                                </button>
                                            </Link>


                                        <button
                                            aria-label="Delete Role"
                                            onClick={() => handleDeleteRole(role.role_id)}
                                            className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                            type="button"
                                        >
                                            <Trash className="w-4 h-4 text-gray-500" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {Object.values(groupedPermissions).length === 0 && rolesWithOutPermissions.length === 0 && (
                                <tr>
                                    <td colSpan={3} className="text-center text-gray-500 px-4 py-6">
                                        No permissions or roles found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}