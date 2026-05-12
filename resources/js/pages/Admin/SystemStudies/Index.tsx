import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from "@/components/ui/button";
import { Pencil, Trash, Plus } from 'lucide-react';

const breadcrumbs = [
  {
    title: 'System Studies',
    href: '/system-studies',
  },
];

interface SystemStudyItem {
  id: number;
  year: string;
  agency_name: string;
  system_study: string;
  start_date: string;
  end_date?: string;
}

interface SystemStudiesIndexProps {
  systemStudies: SystemStudyItem[];
}

export default function SystemStudiesIndex({ systemStudies }: SystemStudiesIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this system study?")) {
      router.delete(route('system-studies.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="System Studies" />

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">System Studies</h1>
          <Link href={route('system-studies.create')}>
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
                <th className="px-4 py-2 text-left text-sm font-medium">Agency Name</th>
                <th className="px-4 py-2 text-left text-sm font-medium">System Study</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Start Date</th>
                <th className="px-4 py-2 text-left text-sm font-medium">End Date</th>
                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {systemStudies.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center text-gray-500 px-4 py-6">
                    No system studies found.
                  </td>
                </tr>
              ) : (
                systemStudies.map((study: SystemStudyItem) => (
                  <tr key={study.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{study.year}</td>
                    <td className="px-4 py-2">{study.agency_name}</td>
                    <td className="px-4 py-2">{study.system_study}</td>
                    <td className="px-4 py-2">{new Date(study.start_date).toLocaleDateString()}</td>
                    <td className="px-4 py-2">{study.end_date ? new Date(study.end_date).toLocaleDateString() : '-'}</td>
                    <td className="px-4 py-2 flex justify-end space-x-2">
                      <Link href={route('system-studies.edit', study.id)}>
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
                        onClick={() => handleDelete(study.id)}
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