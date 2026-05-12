import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Trash, Plus } from 'lucide-react';
import { Button } from "@/components/ui/button";

const breadcrumbs = [
  {
    title: 'Thematic Sessions',
    href: '/thematic-sessions',
  },
];

export default function ThematicSessionsIndex({ thematicSessions }) {
  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this thematic session record?")) {
      router.delete(route('thematic-sessions.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Thematic Sessions" />

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Thematic Sessions</h1>
          <Link href={route('thematic-sessions.create')}>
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
                <th className="px-4 py-2 text-left text-sm font-medium">Agency Type</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Agency Name</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Target Group</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Male Participants</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Female Participants</th>
                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {thematicSessions.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center text-gray-500 px-4 py-6">
                    No thematic sessions found.
                  </td>
                </tr>
              ) : (
                thematicSessions.map(session => (
                  <tr key={session.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{session.year}</td>
                    <td className="px-4 py-2">{new Date(session.start_date).toLocaleDateString()}</td>
                    <td className="px-4 py-2">{new Date(session.end_date).toLocaleDateString()}</td>
                    <td className="px-4 py-2">{session.agency_type}</td>
                    <td className="px-4 py-2">{session.agency_name}</td>
                    <td className="px-4 py-2">{session.target_group}</td>
                    <td className="px-4 py-2">{session.no_of_males_participants}</td>
                    <td className="px-4 py-2">{session.no_of_female_participants}</td>
                    <td className="px-4 py-2 flex justify-end space-x-2">
  <Link href={route('thematic-sessions.participants.index', session.id)}>
    <Button
      variant="outline"
      size="sm"
      className="border-gray-300 text-blue-600 hover:bg-blue-50"
    >
      Participants
    </Button>
  </Link>
  <Link href={route('thematic-sessions.edit', session.id)}>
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
    onClick={() => handleDelete(session.id)}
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