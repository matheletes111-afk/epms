import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Trash, Plus, ChevronDown, ChevronRight, Network, Shield, Users, Search, Info } from "lucide-react";
import { useState, useMemo } from "react";
import React from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Roles & Permissions',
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
    const [searchTerm, setSearchTerm] = useState("");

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

    // Combine all roles for the list
    const allRoles = useMemo(() => {
        const withPerms = Object.values(groupedPermissions).map(g => ({
            ...g.role,
            permissionCount: g.permissions.length,
            permissions: g.permissions,
            hasPermissions: true
        }));

        const withoutPerms = rolesWithOutPermissions.map(r => ({
            ...r,
            permissionCount: 0,
            permissions: [],
            hasPermissions: false
        }));

        const combined = [...withPerms, ...withoutPerms];

        if (!searchTerm) return combined;

        return combined.filter(r =>
            r.role_name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [groupedPermissions, rolesWithOutPermissions, searchTerm]);

    const toggleRole = (roleId: number) => {
        setExpandedRoles(prev => ({
            ...prev,
            [roleId]: !prev[roleId]
        }));
    };

    const handleDeleteRole = (id: number) => {
        if (confirm("Are you sure you want to delete this role? This will also remove all its assigned permissions.")) {
            router.delete(route('roles.destroy', id));
        }
    };

    const handleDeletePermission = (id: number) => {
        if (confirm("Are you sure you want to remove this specific permission?")) {
            router.delete(route('permissions.destroy', id));
        }
    };

    return (
        <AppLayout>
            <Head title="Roles & Permissions" />

            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <Shield className="w-8 h-8 text-indigo-600" />
                            Roles & Permissions
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Configure system roles and define access levels for each module.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Filter roles..."
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm transition-all"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <Link
                            href={route('roles.create')}
                            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Add Role
                        </Link>
                    </div>
                </div>

                {/* Role List */}
                <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    Role Name
                                </th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    Permissions
                                </th>
                                <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {allRoles.map((role) => (
                                <React.Fragment key={role.role_id}>
                                    <tr className={`hover:bg-gray-50 transition-colors ${expandedRoles[role.role_id] ? 'bg-indigo-50/30' : ''}`}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <button
                                                    onClick={() => toggleRole(role.role_id)}
                                                    className="mr-3 p-1 rounded-md hover:bg-gray-200 text-gray-400 hover:text-gray-600 transition-colors"
                                                >
                                                    {expandedRoles[role.role_id] ? (
                                                        <ChevronDown className="h-5 w-5" />
                                                    ) : (
                                                        <ChevronRight className="h-5 w-5" />
                                                    )}
                                                </button>
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center">
                                                        <Users className="h-5 w-5 text-indigo-600" />
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-bold text-gray-900">{role.role_name}</div>
                                                        <div className="text-xs text-gray-500">ID: #{role.role_id}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                role.permissionCount > 0
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                                {role.permissionCount} Permissions
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex justify-end gap-2">
                                                <Link
                                                    href={route('role.to.permission.new', role.role_id)}
                                                    title="Manage Permissions"
                                                    className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-colors"
                                                >
                                                    <Network className="w-5 h-5" />
                                                </Link>

                                                <Link
                                                    href={route('roles.edit', role.role_id)}
                                                    title="Edit Role"
                                                    className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                                                >
                                                    <Pencil className="w-5 h-5" />
                                                </Link>

                                                <button
                                                    onClick={() => handleDeleteRole(role.role_id)}
                                                    title="Delete Role"
                                                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                                                >
                                                    <Trash className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>

                                    {/* Expanded View for Permissions */}
                                    {expandedRoles[role.role_id] && (
                                        <tr>
                                            <td colSpan={3} className="px-6 py-0 bg-gray-50/50">
                                                <div className="py-4 pl-14 pr-6">
                                                    {role.permissionCount > 0 ? (
                                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                                            {role.permissions.map((perm: any) => (
                                                                <div
                                                                    key={perm.role_permission_id}
                                                                    className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-200 shadow-sm group hover:border-indigo-300 transition-all"
                                                                >
                                                                    <div className="flex flex-col">
                                                                        <span className="text-xs font-semibold text-indigo-600 uppercase tracking-tighter">
                                                                            {perm.menu?.menu_label || 'Menu'}
                                                                        </span>
                                                                        <span className="text-sm font-medium text-gray-800">
                                                                            {perm.sub_menu?.sub_menu_label || 'Full Access'}
                                                                        </span>
                                                                    </div>
                                                                    <button
                                                                        onClick={() => handleDeletePermission(perm.role_permission_id)}
                                                                        className="opacity-0 group-hover:opacity-100 p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-all"
                                                                    >
                                                                        <Trash className="w-4 h-4" />
                                                                    </button>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    ) : (
                                                        <div className="flex items-center gap-2 text-gray-500 py-4 italic">
                                                            <Info className="w-4 h-4" />
                                                            No permissions assigned yet.
                                                            <Link href={route('role.to.permission.new', role.role_id)} className="text-indigo-600 font-semibold hover:underline not-italic ml-1">
                                                                Assign now
                                                            </Link>
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>

                    {allRoles.length === 0 && (
                        <div className="text-center py-16 bg-white">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                                <Users className="w-8 h-8 text-gray-400" />
                            </div>
                            <h3 className="text-lg font-medium text-gray-900">No roles found</h3>
                            <p className="mt-1 text-gray-500">
                                {searchTerm ? `No results for "${searchTerm}"` : 'Get started by creating your first role.'}
                            </p>
                            <div className="mt-6">
                                <Link
                                    href={route('roles.create')}
                                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700"
                                >
                                    <Plus className="w-4 h-4 mr-2" />
                                    Add Role
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
