import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from "@/components/ui/button";
import { Pencil, Trash, Plus } from 'lucide-react';

const breadcrumbs = [
  {
    title: 'Subjects',
    href: '/subjects',
  },
];

interface SubjectItem {
  id: number;
  course_name: string;
  target_audience?: string;
  level?: string;
}

interface SubjectsIndexProps {
  subjects: SubjectItem[];
}

export default function SubjectsIndex({ subjects }: SubjectsIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this subject?")) {
      router.delete(route('subjects.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Subjects" />

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Subjects</h1>
          <Link href={route('subjects.create')}>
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
                <th className="px-4 py-2 text-left text-sm font-medium">Course Name</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Target Audience</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Level</th>
                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {subjects.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center text-gray-500 px-4 py-6">
                    No subjects found.
                  </td>
                </tr>
              ) : (
                subjects.map((subject: SubjectItem) => (
                  <tr key={subject.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{subject.course_name}</td>
                    <td className="px-4 py-2">{subject.target_audience || '-'}</td>
                    <td className="px-4 py-2">{subject.level || '-'}</td>
                    <td className="px-4 py-2 flex justify-end space-x-2">
                      <Link href={route('subjects.edit', subject.id)}>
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
                        onClick={() => handleDelete(subject.id)}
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