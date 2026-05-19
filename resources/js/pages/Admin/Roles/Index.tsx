import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Trash, Plus, Users, Search, Shield, Network, Calendar, User as UserIcon } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Roles',
        href: '/roles',
    },
];

export default function Roles({ roles }: any) {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredRoles = useMemo(() => {
        if (!searchTerm) return roles;
        return roles.filter((role: any) =>
            role.role_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (role.role_description && role.role_description.toLowerCase().includes(searchTerm.toLowerCase()))
        );
    }, [roles, searchTerm]);

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this role? This will remove all associated permissions.")) {
            router.delete(route('roles.destroy', id));
        }
    };

    return (
        <AppLayout>
            <Head title="System Roles" />

            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <Users className="w-8 h-8 text-indigo-600" />
                            System Roles
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Create and manage user roles to control access levels across the system.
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

                {/* Role Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredRoles.map((role: any) => (
                        <div key={role.role_id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group">
                            <div className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                                        <Shield className="w-6 h-6" />
                                    </div>
                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <Link
                                            href={route('roles.edit', role.role_id)}
                                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                            title="Edit Role"
                                        >
                                            <Pencil className="w-4 h-4" />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(role.role_id)}
                                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                            title="Delete Role"
                                        >
                                            <Trash className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                <h3 className="text-lg font-bold text-gray-900 mb-2">{role.role_name}</h3>
                                <p className="text-sm text-gray-600 mb-6 line-clamp-2 min-h-[40px]">
                                    {role.role_description || "No description provided for this role."}
                                </p>

                                <div className="space-y-3 pt-4 border-t border-gray-100">
                                    <div className="flex items-center text-xs text-gray-500 gap-2">
                                        <Calendar className="w-3.5 h-3.5" />
                                        Created: {new Date(role.created_on).toLocaleDateString()}
                                    </div>
                                    <div className="flex items-center text-xs text-gray-500 gap-2">
                                        <UserIcon className="w-3.5 h-3.5" />
                                        By: {role.creator?.name || 'System'}
                                    </div>
                                </div>
                            </div>

                            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                                <Link
                                    href={route('role.to.permission.new', role.role_id)}
                                    className="w-full inline-flex justify-center items-center px-4 py-2 border border-indigo-600 text-sm font-semibold rounded-lg text-indigo-600 bg-transparent hover:bg-indigo-600 hover:text-white transition-all duration-300"
                                >
                                    <Network className="w-4 h-4 mr-2" />
                                    Manage Permissions
                                </Link>
                            </div>
                        </div>
                    ))}

                    {filteredRoles.length === 0 && (
                        <div className="col-span-full py-16 text-center bg-white rounded-2xl border-2 border-dashed border-gray-200">
                            <Users className="mx-auto h-12 w-12 text-gray-300" />
                            <h3 className="mt-2 text-sm font-medium text-gray-900">No roles found</h3>
                            <p className="mt-1 text-sm text-gray-500">Try adjusting your search for "{searchTerm}"</p>
                            <div className="mt-6">
                                <Button onClick={() => setSearchTerm("")} variant="outline">Clear Search</Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
