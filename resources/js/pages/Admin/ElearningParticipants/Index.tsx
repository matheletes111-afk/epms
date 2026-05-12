import AppLayout from '@/layouts/app-layout';
import { Head, useForm, router } from '@inertiajs/react';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';

export default function ElearningParticipantsIndex({ course, participants }) {
  const { data, setData, post, processing, errors } = useForm({ file: null });
  const fileInputRef = useRef(null);

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to remove this participant?")) {
      router.delete(route('participants.destroy', id));
    }
  };

  const handleDownload = () => {
    window.location.href = route('participants.export');
  };

  const handleUpload = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  // Use FormData manually
  const formData = new FormData();
  formData.append('file', file);

  router.post(route('participants.import', course.id), formData, {
    forceFormData: true, // 🔥 CRITICAL
    onSuccess: () => {
      alert("Excel uploaded successfully");
      fileInputRef.current.value = '';
    },
    onError: () => {
      alert("Upload failed. Please check your Excel file.");
    },
  });
};



  return (
    <AppLayout>
      <Head title="E-Learning Participants" />

      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">E-Learning Participants for {course.course_name}</h1>
          <div className="flex gap-4">
            <Button onClick={handleDownload} variant="outline" className="text-sm">
              Download Excel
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

        <div className="overflow-x-auto mt-6 bg-white shadow rounded">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                {['Name', 'EID', 'CID', 'Gender', 'Type', 'Agency', 'Course', 'Completion', 'Email', 'Phone', 'Actions'].map((header) => (
                  <th key={header} className="px-4 py-2 text-left text-sm font-medium">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {participants.length === 0 ? (
                <tr>
                  <td colSpan={12} className="text-center py-6 text-gray-500">No participants found.</td>
                </tr>
              ) : (
                participants.map(participant => (
                  <tr key={participant.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{participant.name}</td>
                    <td className="px-4 py-2">{participant.eid}</td>
                    <td className="px-4 py-2">{participant.cid}</td>
                    <td className="px-4 py-2">{participant.gender}</td>
                    <td className="px-4 py-2">{participant.type}</td>
                    <td className="px-4 py-2">{participant.agency}</td>
                    <td className="px-4 py-2">{course.course_name}</td>
                    <td className="px-4 py-2">{participant.completion}</td>
                    <td className="px-4 py-2">{participant.email}</td>
                    <td className="px-4 py-2">{participant.phone}</td>
                    <td className="px-4 py-2">
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(participant.id)}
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
      </div>
    </AppLayout>
  );
}
