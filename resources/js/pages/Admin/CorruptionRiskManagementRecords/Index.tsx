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
    title: 'Corruption Risk Management Records',
    href: '/corruption-risk-management',
  },
];

interface RecordItem {
  id: number;
  year: string;
  agency: string;
  findings: string;
  remarks?: string;
}

interface CorruptionRiskManagementRecordsIndexProps {
  records: RecordItem[];
}

export default function CorruptionRiskManagementRecordsIndex({ records }: CorruptionRiskManagementRecordsIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this record?")) {
      router.delete(route('corruption-risk-management.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Corruption Risk Management Records" />

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Corruption Risk Management Records</h1>
          <Link href={route('corruption-risk-management.create')}>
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
                <th className="px-4 py-2 text-left text-sm font-medium">Agency</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Findings</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Remarks</th>
                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center text-gray-500 px-4 py-6">
                    No records found.
                  </td>
                </tr>
              ) : (
                records.map((record: RecordItem) => (
                  <tr key={record.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{record.year}</td>
                    <td className="px-4 py-2">{record.agency}</td>
                    <td className="px-4 py-2">{record.findings}</td>
                    <td className="px-4 py-2">{record.remarks || '-'}</td>
                    <td className="px-4 py-2 flex justify-end space-x-3">
                      <Link href={route('corruption-risk-management.edit', record.id)}>
                        <button
                          aria-label="Edit"
                          className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                          type="button"
                        >
                          <Pencil className="w-4 h-4 text-gray-700" />
                        </button>
                      </Link>
                      <button
                        aria-label="Delete"
                        onClick={() => handleDelete(record.id)}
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