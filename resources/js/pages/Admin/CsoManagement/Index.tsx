import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from "@/components/ui/button";
import { Pencil, Trash, Plus } from 'lucide-react';

const breadcrumbs = [
  {
    title: 'Cso Management',
    href: '/cso-management',
  },
];

interface BusinessIntegrityItem {
  id: number;
  year?: string;
  agency_type?: string;
  agency_name?: string;
  program_name?: string;
  program_duration?: string;
  total_participants?: string | number;
}

interface BusinessIntegrityIndexProps {
  businessIntegrities: BusinessIntegrityItem[];
}

export default function BusinessIntegrityIndex({ businessIntegrities }: BusinessIntegrityIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this business integrity record?")) {
      router.delete(route('business-integrities.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Cso Management" />

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Cso Management</h1>
          <Link href={route('cso-management.create')}>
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
                <th className="px-4 py-2 text-left text-sm font-medium">Program Duration</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Total Participants</th>
                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {businessIntegrities.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center text-gray-500 px-4 py-6">
                    No CSO management records found.
                  </td>
                </tr>
              ) : (
                businessIntegrities.map((integrity: BusinessIntegrityItem) => (
                  <tr key={integrity.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{integrity.year || '-'}</td>
                    <td className="px-4 py-2">{integrity.agency_type || '-'}</td>
                    <td className="px-4 py-2">{integrity.agency_name || '-'}</td>
                    <td className="px-4 py-2">{integrity.program_name || '-'}</td>
                    <td className="px-4 py-2">{integrity.program_duration || '-'}</td>
                    <td className="px-4 py-2">{integrity.total_participants || '-'}</td>
                    <td className="px-4 py-2 flex justify-end space-x-2">

                      <Link href={route('admin.get.cso.participants', integrity.id)}>
                        <Button
      variant="outline"
      size="sm"
      className="border-gray-300 text-blue-600 hover:bg-blue-50"
    >
      Participants
    </Button>
                      </Link>


                      <Link href={route('cso-management.edit', integrity.id)}>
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