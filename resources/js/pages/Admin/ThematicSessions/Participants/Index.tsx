import React, { useRef } from 'react';
import { useForm, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Index() {
    const { participants, sessionId, thematicSessionId } = usePage().props as any;

    const { data, setData, post, processing, reset } = useForm({
        file: null as File | null,
    });

    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleImport = (e: React.FormEvent) => {
        e.preventDefault();
        if (!data.file) return;
        post(
            route('thematic-sessions.participants.import', [sessionId, thematicSessionId]),
            { file: data.file },
            {
                forceFormData: true,
                onSuccess: () => reset(),
            }
        );
    };

    const handleExport = () => {
        window.location.href = route('thematic-sessions.participants.export', sessionId);
    };

    const handleDelete = (participantId: number) => {
    if (confirm('Are you sure you want to delete this participant?')) {
        router.delete(
            route('thematic-sessions.participants.destroy', [
                sessionId,
                thematicSessionId,
                participantId
            ])
        );
    }
};

    return (
        <AppLayout title="Participants">
            <div className="p-6">
                <h1 className="text-2xl font-bold mb-4">Thematic Session Participants</h1>

                <div className="flex items-center gap-4 mb-6">
                    <form onSubmit={handleImport} className="flex items-center gap-2">
                        <Input
                            type="file"
                            accept=".xlsx,.xls"
                            onChange={(e) => setData('file', e.target.files?.[0] || null)}
                            ref={fileInputRef}
                        />
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Importing...' : 'Import'}
                        </Button>
                    </form>

                    <Button variant="outline" onClick={handleExport}>
                        Export
                    </Button>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full table-auto border">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="border px-4 py-2">EID</th>
                                <th className="border px-4 py-2">CID</th>
                                <th className="border px-4 py-2">Name</th>
                                <th className="border px-4 py-2">Gender</th>
                                <th className="border px-4 py-2">Position Level</th>
                                <th className="border px-4 py-2">Position Title</th>
                                <th className="border px-4 py-2">Email</th>
                                <th className="border px-4 py-2">Mobile No</th>
                                <th className="border px-4 py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {participants.map((p: any, index: number) => (
                                <tr key={index}>
                                    <td className="border px-4 py-2">{p.eid}</td>
                                    <td className="border px-4 py-2">{p.cid}</td>
                                    <td className="border px-4 py-2">{p.name}</td>
                                    <td className="border px-4 py-2">{p.gender}</td>
                                    <td className="border px-4 py-2">{p.position_level}</td>
                                    <td className="border px-4 py-2">{p.position_title}</td>
                                    <td className="border px-4 py-2">{p.email}</td>
                                    <td className="border px-4 py-2">{p.mobile_no}</td>
                                    <td className="border px-4 py-2">
                                       <Button
    variant="destructive"
    size="sm"
    onClick={() => handleDelete(p.id)}
>
    Delete
</Button>

                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
