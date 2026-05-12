import React, { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { usePage, router, Link } from '@inertiajs/react';

interface CorruptionIndexEntry {
  id: number;
  series: string;
  score: string;
  global_rank: string;
  confidence_range: string;
  regional_rank: string;
  remarks?: string;
  [key: string]: any;
}

export default function Edit() {
  const { entry } = usePage().props as { entry: CorruptionIndexEntry };
  const [form, setForm] = useState<CorruptionIndexEntry & { report: File | null }>({ ...entry, report: null });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value, files } = e.target as HTMLInputElement & { files?: FileList };
    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value !== null) formData.append(key, value as any);
    });

    router.post(`/corruption-index/${entry.id}?_method=PUT`, formData);
  }

  return (
    <AppLayout title="Edit Corruption Index Score">
      <div className="p-6 max-w-3xl mx-auto bg-white shadow rounded">
       

        <form onSubmit={handleSubmit} className="space-y-4">
          {['series', 'score', 'global_rank', 'confidence_range', 'regional_rank'].map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium capitalize mb-1">
                {field.replace('_', ' ')}
              </label>
              <input
                type="number"
                name={field}
                defaultValue={entry[field]}
                onChange={handleChange}
                className="border border-gray-300 p-2 rounded w-full"
                required
              />
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium mb-1">Remarks</label>
            <textarea
              name="remarks"
              defaultValue={entry.remarks}
              onChange={handleChange}
              className="border border-gray-300 p-2 rounded w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Report (PDF, DOC)</label>
            <input
              type="file"
              name="report"
              onChange={handleChange}
              className="w-full"
            />
          </div>

          <div className="flex gap-4 mt-2">
            <div className="w-1/2">
              <button
                type="submit"
                className="rounded-full text-xs py-1.5 h-8 w-full bg-blue-600 hover:bg-blue-700 text-white"
                disabled={!form.series || !form.score || !form.global_rank}
              >
                Update
              </button>
            </div>
            <div className="w-1/2">
              <Link href="/corruption-index">
                <button
                  type="button"
                  className="rounded-full text-xs py-1.5 h-8 w-full border border-gray-300 hover:bg-gray-50 text-gray-700"
                >
                  Cancel
                </button>
              </Link>
            </div>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
