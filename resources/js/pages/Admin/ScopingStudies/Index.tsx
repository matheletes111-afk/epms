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
    title: 'Scoping Studies',
    href: '/scoping-studies',
  },
];

interface ScopingStudy {
  scoping_studies_id: number;
  year: string;
  study_name: string;
  study_scope: string;
  published_date: string;
  end_date?: string;
  published_by: string;
}

interface ScopingStudiesIndexProps {
  scopingStudies: ScopingStudy[];
}

export default function ScopingStudiesIndex({ scopingStudies }: ScopingStudiesIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this scoping study record?")) {
      router.delete(route('scoping-studies.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Scoping Studies" />

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Scoping Studies</h1>
          <Link href={route('scoping-studies.create')}>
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
                <th className="px-4 py-2 text-left text-sm font-medium">Study Name</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Study Scope</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Published Date</th>
                <th className="px-4 py-2 text-left text-sm font-medium">End Date</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Published By</th>
                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {scopingStudies.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center text-gray-500 px-4 py-6">
                    No scoping studies found.
                  </td>
                </tr>
              ) : (
                scopingStudies.map((study: ScopingStudy) => (
                  <tr key={study.scoping_studies_id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{study.year}</td>
                    <td className="px-4 py-2">{study.study_name}</td>
                    <td className="px-4 py-2">{study.study_scope}</td>
                    <td className="px-4 py-2">{new Date(study.published_date).toLocaleDateString()}</td>
                    <td className="px-4 py-2">{study.end_date ? new Date(study.end_date).toLocaleDateString() : '-'}</td>
                    <td className="px-4 py-2">{study.published_by}</td>
                    <td className="px-4 py-2 flex justify-end space-x-3">
                      <Link href={route('scoping-studies.edit', study.scoping_studies_id)}>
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
                        onClick={() => handleDelete(study.scoping_studies_id)}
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