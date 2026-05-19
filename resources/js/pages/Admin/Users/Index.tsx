import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User List',
        href: '/users',
    },
];

interface User {
    id: number;
    name: string;
    email: string;
    role?: { role_name: string };
    designation?: { designation_name: string };
    department?: { department_name: string };
    is_active: boolean;
    created_at: string;
    creator?: { name: string };
}

interface UsersProps {
    users: User[];
}

export default function Users({ users }: UsersProps) {

    return (
        <AppLayout>
            <Head title="User List" />
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Users</h1>
                    <Link href={route('users.create')}>
                         <Button
                            size="sm"
                            variant="outline"
                            aria-label="Create Five Year Plan"
                            className="flex items-center gap-2 border-none bg-transparent shadow-none hover:bg-blue-50"
                        >
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500">
                                <Plus className="w-4 h-4 text-white" />
                            </span>
                            <span className="text-blue-600 font-semibold">ADD</span>
                        </Button>
                    </Link>
                </div>
                <div className="overflow-x-auto bg-white shadow rounded">
                    <table className="min-w-full divide-y divide-gray-200">
                       
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 text-left text-sm font-medium">Name</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Email</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Role</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Designation</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Department</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Status</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Created On</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Created By</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className="text-center text-gray-500 px-4 py-6">
                                        No users found.
                                    </td>
                                </tr>
                            ) : (
                                users.map((user: User) => (
                                    <tr key={user.id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-2">{user.name}</td>
                                        <td className="px-4 py-2">{user.email}</td>
                                        <td className="px-4 py-2">{user.role?.role_name || '-'}</td>
                                        <td className="px-4 py-2">{user.designation?.designation_name || '-'}</td>
                                        <td className="px-4 py-2">{user.department?.department_name || '-'}</td>
                                        <td className="px-4 py-2">
                                            <span className={`px-2 py-1 text-xs rounded-full ${user.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                {user.is_active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-2">{new Date(user.created_at).toLocaleDateString()}</td>
                                        <td className="px-4 py-2">{user.creator?.name || 'System'}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-3 items-center">
                                            <Link href={route('users.edit', user.id)}>
                                                <button
                                                    aria-label="Edit"
                                                    className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                    type="button"
                                                >
                                                    <Pencil className="w-4 h-4 text-gray-500" />
                                                </button>
                                            </Link>
                                            <Link
                                                method="post"
                                                href={route('users.toggle-status', user.id)}
                                                as="button"
                                                className="inline-flex items-center px-2 py-1 text-xs font-medium rounded transition"
                                                style={{
                                                    backgroundColor: user.is_active ? '#fee2e2' : '#dcfce7',
                                                    color: user.is_active ? '#b91c1c' : '#15803d',
                                                }}
                                            >
                                                {user.is_active ? 'Inactive' : 'Active'}
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}