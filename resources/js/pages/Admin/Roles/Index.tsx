import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button";
import { router } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Role List',
        href: '/roles',
    },
];

export default function Roles({ roles }) {
    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this role?")) {
            router.delete(route('roles.destroy', id), {
                onSuccess: () => {
                    console.log("Role deleted successfully.");
                },
                onError: (errors) => {
                    console.error("Delete Error:", errors);
                }
            });
        }
    };

    return (
        <AppLayout>
            <Head title="Role List" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex justify-end">
                    <Link 
                        href={route('roles.create')} 
                        className='text-indigo-500 underline'
                    >
                        Create Role
                    </Link>
                </div>
                <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                    <Table>
                        <TableCaption>A list of your roles.</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">ID</TableHead>
                                <TableHead>Role Name</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Created On</TableHead>
                                <TableHead>Created By</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {roles.map((role) => (
                                <TableRow key={role.role_id}>
                                    <TableCell className="font-medium">{role.role_id}</TableCell>
                                    <TableCell>{role.role_name}</TableCell>
                                    <TableCell className="max-w-[300px] truncate">
                                        {role.role_description}
                                    </TableCell>
                                    <TableCell>
                                        {new Date(role.created_on).toLocaleDateString()}
                                    </TableCell>
                                    <TableCell>
                                        {role.creator?.name || 'System'}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Link href={route('roles.edit', role.role_id)}>
                                            <Button>Edit</Button>
                                        </Link>
                                         &nbsp;
                                        <Link href={route('permissions.edit', role.role_id)}>
                                            <Button>Edit Permission</Button>
                                        </Link>
                                        &nbsp;
                                        <Button 
                                            variant="destructive" 
                                            onClick={() => handleDelete(role.role_id)}
                                        >
                                            Delete
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </AppLayout>
    );
}