import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pencil, Trash, Plus } from 'lucide-react';

const breadcrumbs = [
  {
    title: 'Media Integrities',
    href: '/media-integrities',
  },
];

interface MediaIntegrityItem {
  id: number;
  year?: string;
  agency_type?: string;
  agency_name?: string;
  program_name?: string;
  total_participants?: string | number;
}

interface MediaIntegrityIndexProps {
  mediaIntegrities: MediaIntegrityItem[];
}

export default function MediaIntegrityIndex({ mediaIntegrities }: MediaIntegrityIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this media integrity record?")) {
      router.delete(route('media-integrities.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Media Integrities" />

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Media Integrities</h1>
          <Link href={route('media-integrities.create')}>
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
                <th className="px-4 py-2 text-left text-sm font-medium">Year</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Agency Type</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Agency Name</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Program Name</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Total Participants</th>
                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mediaIntegrities.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center text-gray-500 px-4 py-6">
                    No media integrity records found.
                  </td>
                </tr>
              ) : (
                mediaIntegrities.map((integrity: MediaIntegrityItem) => (
                  <tr key={integrity.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{integrity.year || '-'}</td>
                    <td className="px-4 py-2">{integrity.agency_type || '-'}</td>
                    <td className="px-4 py-2">{integrity.agency_name || '-'}</td>
                    <td className="px-4 py-2">{integrity.program_name || '-'}</td>
                    <td className="px-4 py-2">{integrity.total_participants || '-'}</td>
                    <td className="px-4 py-2 flex justify-end space-x-2">
  <Link href={route('media-integrities.edit', integrity.id)}>
    <button
      aria-label="Edit"
      className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
      type="button"
    >
      <Pencil className="w-4 h-4 text-gray-500" />
    </button>
  </Link>

  <button
    aria-label="Delete"
    onClick={() => handleDelete(integrity.id)}
    className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
    type="button"
  >
    <Trash className="w-4 h-4 text-gray-500" />
  </button>

  <Link href={route('admin.participants.index', integrity.id)}>
    <button
      aria-label="Participants"
      className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition text-blue-600 text-xs font-medium border border-blue-500 px-2 py-1"
      type="button"
    >
      Participants
    </button>
  </Link>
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