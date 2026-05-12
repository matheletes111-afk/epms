import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from "@/components/ui/button";
import { Pencil, Trash, Plus } from 'lucide-react';

const breadcrumbs = [
  {
    title: 'Training of Trainers',
    href: '/training-of-trainers',
  },
];

interface TrainingItem {
  id: number;
  year: string;
  start_date?: string;
  end_date?: string;
  agency_type: string;
  agency_name: string;
  tag_group: string;
  no_of_male_participants: number;
  no_of_female_participants: number;
}

interface TrainingOfTrainersIndexProps {
  trainings: TrainingItem[];
}

export default function TrainingOfTrainersIndex({ trainings }: TrainingOfTrainersIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this training record?")) {
      router.delete(route('training-of-trainers.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Training of Trainers" />

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Training of Trainers</h1>
          <Link href={route('training-of-trainers.create')}>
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
                <th className="px-4 py-2 text-left text-sm font-medium">Tag Group</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Male Participants</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Female Participants</th>
                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {trainings.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center text-gray-500 px-4 py-6">
                    No training records found.
                  </td>
                </tr>
              ) : (
                trainings.map(training => (
                  <tr key={training.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{training.year}</td>
                    <td className="px-4 py-2">{training.start_date ? new Date(training.start_date).toLocaleDateString() : '-'}</td>
                    <td className="px-4 py-2">{training.end_date ? new Date(training.end_date).toLocaleDateString() : '-'}</td>
                    <td className="px-4 py-2">{training.agency_type}</td>
                    <td className="px-4 py-2">{training.agency_name}</td>
                    <td className="px-4 py-2">{training.tag_group}</td>
                    <td className="px-4 py-2">{training.no_of_male_participants}</td>
                    <td className="px-4 py-2">{training.no_of_female_participants}</td>
                    <td className="px-4 py-2 flex justify-end space-x-2">
                      <Link href={route('training-of-trainers.edit', training.id)}>
                        <button
                          aria-label="Edit"
                          className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                          type="button"
                        >
                          <Pencil className="w-4 h-4 text-gray-500" />
                        </button>
                      </Link>

                      <Link href={route('training-participants.index', training.id)}>
  <button
    className="text-xs px-2 py-1 border rounded text-blue-600 border-blue-500 hover:bg-blue-50"
    type="button"
  >
    Participants
  </button>
</Link>

                      <button
                        aria-label="Delete"
                        onClick={() => handleDelete(training.id)}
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