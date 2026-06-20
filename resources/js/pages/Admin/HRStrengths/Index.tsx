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
    title: 'HR Strengths',
    href: '/hr-strengths',
  },
];

interface HRStrengthItem {
  id: number;
  fiscalyear: { fiscal_year: string } | null;
  department: { department_name: string } | null;
  division: { division_name: string } | null;
  female_count: number;
  male_count: number;
  total_count: number;
}

interface HRStrengthsIndexProps {
  hrStrengths: HRStrengthItem[];
}

export default function HRStrengthsIndex({ hrStrengths }: HRStrengthsIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this HR Strength record?")) {
      router.delete(route('hr-strengths.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="HR Strengths" />

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">HR Strengths</h1>
          <Link href={route('hr-strengths.create')}>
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
                <th className="px-4 py-2 text-left text-sm font-medium">Department</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Division</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Female Count</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Male Count</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Total Count</th>
                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {hrStrengths.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center text-gray-500 px-4 py-6">
                    No HR strengths found.
                  </td>
                </tr>
              ) : (
                hrStrengths.map((strength: HRStrengthItem) => (
                  <tr key={strength.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{strength.fiscalyear?.fiscal_year || 'N/A'}</td>
                    <td className="px-4 py-2">{strength.department?.department_name || 'N/A'}</td>
                    <td className="px-4 py-2">{strength.division?.division_name || 'All Divisions'}</td>
                    <td className="px-4 py-2">{strength.female_count}</td>
                    <td className="px-4 py-2">{strength.male_count}</td>
                    <td className="px-4 py-2">{strength.total_count}</td>
                    <td className="px-4 py-2 flex justify-end space-x-2">
                      <Link href={route('hr-strengths.edit', strength.id)}>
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
                        onClick={() => handleDelete(strength.id)}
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