import AppLayout from '@/layouts/app-layout';
import { Head, useForm, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { useRef } from 'react';

export default function TrainingParticipantsIndex({ training, participants }) {
  const { data, setData, post } = useForm({ file: null });
  const fileInputRef = useRef(null);

  const handleDelete = (id) => {
    if (confirm('Remove this participant?')) {
      router.delete(route('training-participants.destroy', id));
    }
  };

const handleUpload = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append('file', file);

  // Send as FormData to Laravel
  router.post(
    route('training-participants.import', training.id),
    formData,
    {
      forceFormData: true, // 👈 ensures it's sent as multipart/form-data
      onSuccess: () => {
        fileInputRef.current.value = '';
        router.visit(route('training-participants.index', training.id)); // refresh list
      },
    }
  );
};




  const handleExport = () => {
        window.location.href = route('training-participants.export.new.updated');
    };

  return (
    <AppLayout>
      <Head title="Training Participants" />

      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">
            Participants - {training.agency_name}
          </h1>

          <div className="flex gap-4">
             <Button variant="outline" onClick={handleExport}>
                        Export
                    </Button>

            <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded">
              Upload Excel
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={handleUpload}
                ref={fileInputRef}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <table className="min-w-full bg-white shadow rounded">
          <thead className="bg-gray-100">
            <tr>
              {['EID', 'CID', 'Name', 'Gender', 'Position Level','Position Title', 'Email', 'Mobile', 'Actions'].map(col => (
                <th key={col} className="px-4 py-2 text-sm">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {participants.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-4 text-gray-500">No participants yet.</td>
              </tr>
            ) : (
              participants.map(p => (
                <tr key={p.id} className="border-t">
                  <td className="px-4 py-2">{p.eid}</td>
                  <td className="px-4 py-2">{p.cid}</td>
                  <td className="px-4 py-2">{p.name}</td>
                  <td className="px-4 py-2">{p.gender}</td>
                  <td className="px-4 py-2">{p.position_level}</td>
                   <td className="px-4 py-2">{p.position_title}</td>
                  <td className="px-4 py-2">{p.email}</td>
                  <td className="px-4 py-2">{p.mobile}</td>
                  <td className="px-4 py-2">
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(p.id)}
                    >
                      Remove
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
