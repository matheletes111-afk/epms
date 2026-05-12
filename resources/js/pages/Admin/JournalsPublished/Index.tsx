import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { router } from '@inertiajs/react';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Pencil, Trash, Plus } from 'lucide-react';

const breadcrumbs = [
  {
    title: 'Journals Published',
    href: '/journals-published',
  },
];

interface Journal {
  journals_publisheds_id: number;
  year: string;
  journal_name: string;
  published_date: string;
  published_by: string;
}

interface JournalsPublishedIndexProps {
  journals: Journal[];
}

export default function JournalsPublishedIndex({ journals }: JournalsPublishedIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this journal published record?")) {
      router.delete(route('journals-published.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Journals Published" />

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Journals Published</h1>
          <Link href={route('journals-published.create')}>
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
                <th className="px-4 py-2 text-left text-sm font-medium">Journal Name</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Published Date</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Published By</th>
                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {journals.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center text-gray-500 px-4 py-6">
                    No journals found.
                  </td>
                </tr>
              ) : (
                journals.map((journal: Journal) => (
                  <tr key={journal.journals_publisheds_id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{journal.year}</td>
                    <td className="px-4 py-2">{journal.journal_name}</td>
                    <td className="px-4 py-2">{new Date(journal.published_date).toLocaleDateString()}</td>
                    <td className="px-4 py-2">{journal.published_by}</td>
                    <td className="px-4 py-2 flex justify-end space-x-3">
                      <Link href={route('journals-published.edit', journal.journals_publisheds_id)}>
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
                        onClick={() => handleDelete(journal.journals_publisheds_id)}
                        className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                        type="button"
                      >
                        <Trash className="w-4 h-4 text-gray-500" />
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