import React, { useRef } from 'react';
import { usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout'; // 👈 Sidebar layout

export default function Index() {
    const { mediaIntegrity, participants } = usePage().props as any;
    const fileInputRef = useRef(null);

    const handleUpload = (e: React.FormEvent) => {
        e.preventDefault();

        const formData = new FormData();
        const file = (fileInputRef.current as any)?.files[0];

        if (!file) {
            alert('Please select a file');
            return;
        }

        formData.append('file', file);

        router.post(`/admin/${mediaIntegrity.id}/participants/import`, formData, {
            forceFormData: true,
            onSuccess: () => {
                (fileInputRef.current as any).value = null;
            },
        });
    };

    const handleDownload = () => {
        window.location.href = `/admin/${mediaIntegrity.id}/participants/export`;
    };

       const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this?')) {
        router.get(route('admin.participants.index.delete.participant', id));
    }
};

    return (
        <AppLayout>
            <div className="p-6">
                <h2 className="text-xl font-bold mb-4">Participants - {mediaIntegrity.title}</h2>

                <form onSubmit={handleUpload} className="mb-4 flex gap-4 items-center">
                    <input type="file" ref={fileInputRef} accept=".xlsx, .xls" className="border px-2 py-1" />
                    <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Upload Excel</button>
                    <button type="button" onClick={handleDownload} className="bg-green-600 text-white px-4 py-2 rounded">Download Excel</button>
                </form>

                <table className="w-full border">
                    <thead>
                        <tr>
                            <th className="px-4 py-2 border">Name</th>
                            <th className="px-4 py-2 border">EID</th>
                            <th className="px-4 py-2 border">CID</th>
                            <th className="px-4 py-2 border">Gender</th>
                            <th className="px-4 py-2 border">Email</th>
                            <th className="px-4 py-2 border">Mobile No</th>
                            <th className="px-4 py-2 text-left text-sm font-medium">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {participants.map((p: any, i: number) => (
                            <tr key={i}>
                                <td className="px-4 py-2 border">{p.name}</td>
                                <td className="px-4 py-2 border">{p.eid}</td>
                                <td className="px-4 py-2 border">{p.cid}</td>
                                <td className="px-4 py-2 border">{p.gender}</td>
                                <td className="px-4 py-2 border">{p.email}</td>
                                <td className="px-4 py-2 border">{p.mobile_no}</td>
                                 <td className="px-4 py-2">
    <button
        onClick={() => handleDelete(p.id)}
        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
    >
        Delete
    </button>
</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}
