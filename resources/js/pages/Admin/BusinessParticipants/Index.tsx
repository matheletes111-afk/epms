import React, { useRef } from 'react';
import { usePage, router, Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';


export default function BusinessParticipantsIndex() {
    const { participants, flash, businessIntegrityId } = usePage().props as any;
    const fileInput = useRef<HTMLInputElement>(null);

    const handleImport = (e: React.FormEvent) => {
        e.preventDefault();
        if (fileInput.current?.files?.length) {
            const formData = new FormData();
            formData.append('file', fileInput.current.files[0]);

            router.post(
                route('admin.business-integrities.participants.import', businessIntegrityId),
                formData,
                {
                    forceFormData: true,
                    preserveScroll: true,
                }
            );
        }
    };

    const handleExport = () => {
        window.location.href = route('admin.business-integrities.participants.export', businessIntegrityId);
    };

   const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this participant?')) {
        router.delete(route('admin.business-integrities.participants.destroy', {businessIntegrity: businessIntegrityId, id: id}));
    }
};


    return (
        <AppLayout>
            <Head title="Business Participants" />

            <div className="p-6 space-y-4">
                <h2 className="text-2xl font-bold mb-4">Business Participants</h2>

                {/* Flash messages */}
                {flash.success && <div className="text-green-600">{flash.success}</div>}
                {flash.error && <div className="text-red-600">{flash.error}</div>}

                {/* Import / Export Section */}
                <form onSubmit={handleImport} className="flex items-center gap-4 mb-4">
                    <input
                        type="file"
                        name="file"
                        ref={fileInput}
                        className="border px-2 py-1"
                        required
                    />
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                        Upload Excel
                    </button>
                    <button
                        type="button"
                        onClick={handleExport}
                        className="bg-green-600 text-white px-4 py-2 rounded"
                    >
                        Download Excel
                    </button>
                </form>

                {/* Table */}
                <div className="overflow-x-auto bg-white shadow rounded">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 text-left text-sm font-medium">Name</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">EID</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">CID</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Gender</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Email</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Mobile No</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {participants.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="text-center text-gray-500 px-4 py-6">
                                        No participants found.
                                    </td>
                                </tr>
                            ) : (
                                participants.map((p: any) => (
                                    <tr key={p.id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-2">{p.name}</td>
                                        <td className="px-4 py-2">{p.eid}</td>
                                        <td className="px-4 py-2">{p.cid}</td>
                                        <td className="px-4 py-2">{p.gender}</td>
                                        <td className="px-4 py-2">{p.email}</td>
                                        <td className="px-4 py-2">{p.mobile_no}</td>
                                       <td className="px-4 py-2">
    <button
        onClick={() => handleDelete(p.id)}
        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
    >
        Delete
    </button>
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
