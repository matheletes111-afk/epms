import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { usePage, router, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Plus, Pencil, Trash } from 'lucide-react';

interface Entry {
  id: number;
  series: string;
  score: number;
  global_rank: number;
}

export default function Index() {
  const { entries } = usePage<{ entries: Entry[] }>().props;

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this entry?')) {
      router.delete(`/corruption-index/${id}`);
    }
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Corruption Index Scores</h1>
          <Link href="/corruption-index/create">
            <Button
              size="sm"
              variant="outline"
              aria-label="Create Five Year Plan"
              className="flex items-center gap-2 border-none bg-transparent shadow-none hover:bg-blue-50"
            >
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500">
                <Plus className="w-4 h-4 text-white" />
              </span>
              <span className="text-blue-600 font-semibold">ADD</span>
            </Button>
          </Link>
        </div>

        <div className="overflow-x-auto bg-white shadow rounded">
          <table className="min-w-full divide-y divide-gray-200">

            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium">Series</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Score</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Global Rank</th>
                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {entries.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center text-gray-500 px-4 py-6">
                    No entries found.
                  </td>
                </tr>
              ) : (
                entries.map((entry: Entry) => (
                  <tr key={entry.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{entry.series}</td>
                    <td className="px-4 py-2">{entry.score}</td>
                    <td className="px-4 py-2">{entry.global_rank}</td>
                    <td className="px-4 py-2 flex justify-end space-x-3">
                      <Link href={`/corruption-index/${entry.id}/edit`}>
                        <button
                          aria-label="Edit"
                          className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                          type="button"
                        >
                          <Pencil className="w-4 h-4 text-gray-700" />
                        </button>
                      </Link>
                      <button
                        aria-label="Delete"
                        onClick={() => handleDelete(entry.id)}
                        className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                        type="button"
                      >
                        <Trash className="w-4 h-4 text-gray-700" />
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
