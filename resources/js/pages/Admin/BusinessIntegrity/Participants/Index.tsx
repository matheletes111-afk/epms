import AppLayout from '@/layouts/app-layout';
import { Head, usePage } from '@inertiajs/react';

export default function Participants() {
  const { businessIntegrity, participants } = usePage().props as any;

  return (
    <AppLayout>
      <Head title="Participants" />

      <div className="p-6 space-y-4">
        <h1 className="text-xl font-bold">Participants for: {businessIntegrity.program_name}</h1>

        <table className="min-w-full divide-y divide-gray-200 border">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">EID</th>
              <th className="px-4 py-2">CID</th>
              <th className="px-4 py-2">Gender</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Mobile No</th>
            </tr>
          </thead>
          <tbody>
            {participants.map((p: any, i: number) => (
              <tr key={i} className="border-t">
                <td className="px-4 py-2">{p.name}</td>
                <td className="px-4 py-2">{p.eid}</td>
                <td className="px-4 py-2">{p.cid}</td>
                <td className="px-4 py-2">{p.gender}</td>
                <td className="px-4 py-2">{p.email}</td>
                <td className="px-4 py-2">{p.mobile_no}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}