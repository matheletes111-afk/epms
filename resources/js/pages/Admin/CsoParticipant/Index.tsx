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
    const { props } = usePage();
    const cso_details = props.cso_details;

      const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && cso_details?.id) {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('cso_participants_id', cso_details.id);

      router.post(route('admin.cso-participants.import'), formData, {
        forceFormData: true,
        onSuccess: () => {
          e.target.value = ''; // Clear input
        },
      });
    }
  };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this participant?')) {
            router.delete(route('admin.cso-participants.destroy', id));
        }
    };

    return (
        <AppLayout>
            <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-xl font-bold">CSO Participants</h1>
                    <div className="flex gap-3 flex-wrap">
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

                        <a
    href={route('admin.cso-participants.download-template')}
    target="_blank"
    rel="noopener noreferrer"
>
    <Button variant="outline">Download Excel Format</Button>
</a>


                        <Link href={route('admin.cso-participants.create')}>
                            {/*<Button>Add Participant</Button>*/}
                        </Link>
                    </div>
                </div>

                {flash?.success && (
                    <div className="mb-4 text-green-600 font-medium">{flash.success}</div>
                )}

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>EID</TableHead>
                            <TableHead>CID</TableHead>
                            <TableHead>Gender</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Phone</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {participants.length > 0 ? (
                            participants.map((p: any) => (
                                <TableRow key={p.id}>
                                    <TableCell>{p.name}</TableCell>
                                    <TableCell>{p.eid}</TableCell>
                                    <TableCell>{p.cid}</TableCell>
                                    <TableCell>{p.gender}</TableCell>
                                    <TableCell>{p.email}</TableCell>
                                    <TableCell>{p.phone}</TableCell>
                                    <TableCell className="flex gap-2">
                                        {/* Uncomment for Edit functionality */}
                                        {/* <Link href={route('admin.cso-participants.edit', p.id)}>
                                            <Button size="sm">Edit</Button>
                                        </Link> */}
                                        <Button
                                            variant="destructive"
                                            size="sm"
                                            onClick={() => handleDelete(p.id)}
                                        >
                                            Delete
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={7} className="text-center text-gray-500 py-6">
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
