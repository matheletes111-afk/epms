import React, { useRef } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell
} from '@/components/ui/table';

export default function Index() {
    const { participants = [], flash } = usePage().props as any;
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const formData = new FormData();
            formData.append('file', file);

            router.post(route('admin.club-members-participants.import'), formData, {
                forceFormData: true,
                onSuccess: () => {
                    e.target.value = '';
                }
            });
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this participant?')) {
            router.delete(route('admin.club-members-participants.destroy', id));
        }
    };

    return (
        <AppLayout>
            <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-xl font-bold">Club Members Participants</h1>
                    <div className="flex gap-3">
                        <input
                            type="file"
                            accept=".xlsx,.xls"
                            ref={fileInputRef}
                            className="hidden"
                            onChange={handleFileUpload}
                        />

                        <Button onClick={() => fileInputRef.current?.click()}>
                            Upload via Excel
                        </Button>

                        {/*  Download Excel Format Button */}
                        <a
                            href={route('admin.club-members-participants.download-template') as string}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button variant="outline">Download Excel Format</Button>
                        </a>

                        <Link href={route('admin.club-members-participants.create')}>
                           {/* <Button>Add Participant</Button>*/}
                        </Link>
                    </div>
                </div>

                {flash?.success && (
                    <div className="mb-4 text-green-600 font-medium">{flash.success}</div>
                )}

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>CID</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Gender</TableHead>
                            <TableHead>Grade</TableHead>
                            <TableHead>Member Since</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {participants.length > 0 ? (
                            participants.map((p: any) => (
                                <TableRow key={p.id}>
                                    <TableCell>{p.cid}</TableCell>
                                    <TableCell>{p.name}</TableCell>
                                    <TableCell>{p.gender}</TableCell>
                                    <TableCell>{p.grade}</TableCell>
                                    <TableCell>{p.member_since}</TableCell>
                                    <TableCell className="flex gap-1">
                                        {/* Uncomment below if you want Edit */}
                                        {/* <Link href={route('admin.club-members-participants.edit', p.id)}>
                                            <Button size="sm">Edit</Button>
                                        </Link> */}
                                        <Button size="sm" variant="destructive" onClick={() => handleDelete(p.id)}>
                                            Delete
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center text-gray-500 py-6">
                                    No participants found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </AppLayout>
    );
}
