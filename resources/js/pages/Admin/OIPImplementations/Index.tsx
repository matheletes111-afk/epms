import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from "@/components/ui/button";
import { Pencil, Trash, Plus } from 'lucide-react';

const breadcrumbs = [
  {
    title: 'OIP Implementations',
    href: '/oip-implementations',
  },
];

interface OipImplementationItem {
  id: number;
  year: string;
  agency_name: string;
  contact_email: string;
  contact_phone: string;
  score: number;
  rating: string;
}

interface OIPImplementationsIndexProps {
  oipImplementations: OipImplementationItem[];
}

export default function OIPImplementationsIndex({ oipImplementations }: OIPImplementationsIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this OIP Implementation?")) {
      router.delete(route('oip-implementations.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="OIP Implementations" />

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">OIP Implementations</h1>
          <Link href={route('oip-implementations.create')}>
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
                <th className="px-4 py-2 text-left text-sm font-medium">Contact Email</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Contact Phone</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Score</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Rating</th>
                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {oipImplementations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center text-gray-500 px-4 py-6">
                    No OIP Implementations found.
                  </td>
                </tr>
              ) : (
                oipImplementations.map((impl: OipImplementationItem) => (
                  <tr key={impl.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{impl.year}</td>
                    <td className="px-4 py-2">{impl.agency_name}</td>
                    <td className="px-4 py-2">{impl.contact_email}</td>
                    <td className="px-4 py-2">{impl.contact_phone}</td>
                    <td className="px-4 py-2">{impl.score}</td>
                    <td className="px-4 py-2">{impl.rating}</td>
                    <td className="px-4 py-2 flex justify-end space-x-2">
                      <Link href={route('oip-implementations.edit', impl.id)}>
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
                        onClick={() => handleDelete(impl.id)}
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