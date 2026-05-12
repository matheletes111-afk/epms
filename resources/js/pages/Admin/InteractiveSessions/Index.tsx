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
    title: 'Interactive Sessions',
    href: '/interactive-sessions',
  },
];

interface SessionItem {
  id: number;
  year: string;
  start_date: string;
  end_date: string;
  agency_name: string;
  agency_type: string;
  target_group: string;
  no_of_males_participants: number;
  no_of_female_participants: number;
}

interface InteractiveSessionsIndexProps {
  sessions: SessionItem[];
}

export default function InteractiveSessionsIndex({ sessions }: InteractiveSessionsIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this session?")) {
      router.delete(route('interactive-sessions.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Interactive Sessions" />

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Interactive Sessions</h1>
          <Link href={route('interactive-sessions.create')}>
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
                <th className="px-4 py-2 text-left text-sm font-medium">Start Date</th>
                <th className="px-4 py-2 text-left text-sm font-medium">End Date</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Agency</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Target Group</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Participants (M/F)</th>
                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sessions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center text-gray-500 px-4 py-6">
                    No interactive sessions found.
                  </td>
                </tr>
              ) : (
                sessions.map((session: SessionItem) => (
                  <tr key={session.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{session.year}</td>
                    <td className="px-4 py-2">{new Date(session.start_date).toLocaleDateString()}</td>
                    <td className="px-4 py-2">{new Date(session.end_date).toLocaleDateString()}</td>
                    <td className="px-4 py-2">{session.agency_name} ({session.agency_type})</td>
                    <td className="px-4 py-2">{session.target_group}</td>
                    <td className="px-4 py-2">{session.no_of_males_participants} / {session.no_of_female_participants}</td>
                    <td className="px-4 py-2 flex justify-end space-x-2">
                      <Link href={route('interactive-sessions.edit', session.id)}>
                        <button
                          aria-label="Edit"
                          className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                          type="button"
                        >
                          <Pencil className="w-4 h-4 text-gray-700" />
                        </button>
                      </Link>

                      <Link href={route('interactive-sessions.participants.index', session.id)}>
  <button
    aria-label="Participants"
    className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
    type="button"
  >
    <span className="text-xs text-blue-500 underline">Participants</span>
  </button>
</Link>


                      <button
                        aria-label="Delete"
                        onClick={() => handleDelete(session.id)}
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