import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Users, ChevronLeft, Save, Info } from "lucide-react";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Roles',
        href: '/roles',
    },
    {
        title: 'Form',
        href: '#',
    },
];

export default function RoleForm({ authUserId, role }: any) {
    const { data, setData, post, put, processing, errors } = useForm({
        role_name: role?.role_name || '',
        role_description: role?.role_description || '',
        created_by: authUserId
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (role && role.role_id) {
            put(route('roles.update', { role: role.role_id }));
        } else {
            post(route('roles.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={role ? "Edit Role" : "Create Role"} />

            <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-100 rounded-lg">
                            <Users className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                {role ? "Edit System Role" : "Create New Role"}
                            </h1>
                            <p className="text-sm text-gray-500">
                                Define the role name and a brief description of its purpose.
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
                        <div className="space-y-6">
                            {/* Role Name */}
                            <div className="space-y-2">
                                <Label htmlFor="role_name" className="text-sm font-bold text-gray-700">Role Name</Label>
                                <Input
                                    id="role_name"
                                    type="text"
                                    required
                                    maxLength={100}
                                    value={data.role_name}
                                    onChange={(e) => setData('role_name', e.target.value)}
                                    placeholder="e.g. Department Head, Finance Manager"
                                    className="h-11 border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                    disabled={processing}
                                />
                                <InputError message={errors.role_name} />
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <Label htmlFor="role_description" className="text-sm font-bold text-gray-700">Description</Label>
                                <Textarea
                                    id="role_description"
                                    value={data.role_description}
                                    onChange={(e) => setData('role_description', e.target.value)}
                                    placeholder="Briefly describe what users with this role can do..."
                                    className="min-h-[120px] border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-all py-3"
                                    disabled={processing}
                                    maxLength={500}
                                />
                                <InputError message={errors.role_description} />
                            </div>

                            {/* Notice */}
                            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 flex gap-3">
                                <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                <div className="text-sm text-blue-700">
                                    <p className="font-semibold mb-1">Tip:</p>
                                    After creating the role, you'll be able to assign specific module permissions in the next step.
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-gray-100 flex items-center justify-end gap-4">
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
                                {processing ? 'Processing...' : (role ? 'Update Role' : 'Create Role')}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
