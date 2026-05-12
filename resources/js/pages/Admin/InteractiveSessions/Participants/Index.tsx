import React, { useRef } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Upload, Download, Trash, Plus } from 'lucide-react';

import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell
} from '@/components/ui/table';

interface Participant {
    id: number;
    eid: string;
    cid: string;
    name: string;
    gender: string;
    position_level: string;
    position_title: string;
    email: string;
    mobile_no: string;
}

interface ParticipantsIndexProps {
    session: {
        id: number;
        year: string;
    };
    participants: Participant[];
}

export default function ParticipantsIndex({ session, participants }: ParticipantsIndexProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const { post, setData, reset } = useForm({
        file: null as File | null,
    });

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this participant?')) {
            router.delete(route('interactive-sessions.participants.destroy', [session.id, id]));
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    // const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     const file = e.target.files?.[0];

    //     if (file && /\.(xlsx|xls|csv)$/i.test(file.name)) {
    //         setData('file', file);

    //         post(route('interactive-sessions.participants.import', session.id), {
    //             forceFormData: true,
    //             onSuccess: () => {
    //                 alert('Excel imported successfully');
    //                 reset();
    //                 window.location.reload();
    //             },
    //             onError: () => {
    //                 alert('Import failed. Please check the Excel format.');
    //             },
    //         });
    //     } else {
    //         alert('Please select a valid Excel file (.xlsx, .xls, .csv)');
    //     }
    // };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && session?.id) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('session_id', String(session.id)); // match your backend param

        router.post(route('interactive-sessions.participants.import', session.id), formData, {
            forceFormData: true,
            onSuccess: () => {
                e.target.value = ''; // Clear file input
            },
        });
    }
};


    const handleDownload = () => {
        window.open(route('interactive-sessions.participants.export', session.id), '_blank');
    };

    return (
        <AppLayout>
            <Head title={`Participants - ${session.year}`} />

            <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-xl font-bold">Participants for {session.year}</h1>
                    <div className="flex gap-3 flex-wrap">
                        <input
                            type="file"
                            accept=".xlsx,.xls,.csv"
                            ref={fileInputRef}
                            className="hidden"
                            onChange={handleFileUpload}
                        />

                        <Button variant="outline" onClick={handleUploadClick} className="flex items-center gap-2">
                            <Upload className="w-4 h-4" />
                            Upload Excel
                        </Button>

                        <Button variant="outline" onClick={handleDownload} className="flex items-center gap-2">
                            <Download className="w-4 h-4" />
                            Download Excel
                        </Button>

                        {/* <Link href={route('interactive-sessions.participants.create', session.id)}>
                            <Button className="flex items-center gap-2">
                                <Plus className="w-4 h-4" />
                                Add Participant
                            </Button>
                        </Link> */}
                    </div>
                </div>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>EID</TableHead>
                            <TableHead>CID</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Gender</TableHead>
                            <TableHead>Position</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Mobile No.</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {participants.length > 0 ? (
                            participants.map((p) => (
                                <TableRow key={p.id}>
                                    <TableCell>{p.eid}</TableCell>
                                    <TableCell>{p.cid}</TableCell>
                                    <TableCell>{p.name}</TableCell>
                                    <TableCell>{p.gender}</TableCell>
                                    <TableCell>{p.position_level} - {p.position_title}</TableCell>
                                    <TableCell>{p.email}</TableCell>
                                    <TableCell>{p.mobile_no}</TableCell>
                                    <TableCell className="flex gap-2">
                                        <Button
                                            variant="destructive"
                                            size="sm"
                                            onClick={() => handleDelete(p.id)}
                                            className="flex items-center gap-1"
                                        >
                                            <Trash className="w-4 h-4" />
                                            Delete
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={8} className="text-center text-gray-500 py-6">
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
