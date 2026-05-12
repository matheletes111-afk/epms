import React, { useRef } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

interface Participant {
  id: number;
  cid: string;
  name: string;
  gender: string;
  grade: string;
  member_since: string;
}

interface PageProps {
  program: {
    id: number;
    program_name: string;
  };
  participants: Participant[];
}

export default function IntegrityProgramParticipantsIndex({ program, participants }: PageProps) {
  const { post, setData, data, processing, errors } = useForm<{ file: File | null }>({
    file: null,
  });

  const fileInput = useRef<HTMLInputElement>(null);

  const handleImport = (e: React.FormEvent) => {
    e.preventDefault();
    if (data.file) {
      post(route('integrity-program-participants.import', program.id));
    }
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this participant?')) {
      router.delete(route('integrity-program-participants.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Program Participants" />

      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Participants for: {program.program_name}</h1>

          <div className="flex items-center gap-3">
            <form onSubmit={handleImport} className="flex items-center gap-2">
              <input
                type="file"
                ref={fileInput}
                onChange={e => setData('file', e.target.files?.[0] || null)}
                className="border rounded px-2 py-1 text-sm"
              />
              <button
                type="submit"
                disabled={processing}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
              >
                Import Excel
              </button>
            </form>
            <a
              href={route('integrity-program-participants.export', program.id)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
            >
              Export Excel
            </a>
          </div>
        </div>

        {errors.file && (
          <div className="text-red-600 text-sm">{errors.file}</div>
        )}

        <div className="overflow-x-auto bg-white shadow rounded">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium">CID</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Name</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Gender</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Grade</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Member Since</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {participants.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center text-gray-500 px-4 py-6">
                    No participants found.
                  </td>
                </tr>
              ) : (
                participants.map((participant) => (
                  <tr key={participant.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{participant.cid}</td>
                    <td className="px-4 py-2">{participant.name}</td>
                    <td className="px-4 py-2">{participant.gender}</td>
                    <td className="px-4 py-2">{participant.grade}</td>
                    <td className="px-4 py-2">{participant.member_since}</td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => handleDelete(participant.id)}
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
