import React, { useState } from 'react';
import { router, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Pencil, Trash, Plus } from 'lucide-react';

export default function Index() {
  const { reports, agencies, filters } = usePage().props as any;

  const [year, setYear] = useState(filters.year || '');
  const [agencyId, setAgencyId] = useState(filters.agency_id || '');

  const handleFilter = () => {
    router.get(route('scoping-study-reports.index'), { year, agency_id: agencyId });
  };

  const handleClear = () => {
    setYear('');
    setAgencyId('');
    router.get(route('scoping-study-reports.index'));
  };

  return (
    <AppLayout title="Scoping Study Report">
   
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-4">Scoping Study Report</h2>

        {/* Filter Section */}
        <div className="flex flex-wrap items-end gap-3 mb-6">
          <div>
            <label className="block text-sm font-medium">Year</label>
            <select
              className="border rounded px-2 py-1 w-full"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option value="">Select Year</option>
              {Array.from({ length: 51 }, (_, i) => {
                const y = 2000 + i;
                return (
                  <option key={y} value={y}>
                    {y}
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Agency</label>
            <select
              className="border rounded px-2 py-1 w-full"
              value={agencyId}
              onChange={(e) => setAgencyId(e.target.value)}
            >
              <option value="">Select Agency</option>
              {agencies.map((a: any) => (
                <option key={a.id} value={a.id}>
                  {a.agency_name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <Button onClick={handleFilter}>Search</Button>
            <Button variant="secondary" onClick={handleClear}>
              Clear
            </Button>
            <Button
              variant="default"
              className="flex items-center gap-1"
              onClick={() => router.get(route('scoping-study-reports.create'))}
            >
              <Plus size={16} />
              Add
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border rounded-lg">
          <table className="min-w-full border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Sl. No</th>
                <th className="border p-2">Agency</th>
                <th className="border p-2">Year</th>
                <th className="border p-2">Study Name</th>
                <th className="border p-2">Study Description</th>
                <th className="border p-2">Completion Date</th>
                <th className="border p-2 w-28">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.length > 0 ? (
                reports.map((report: any, index: number) => (
                  <tr key={report.id}>
                    <td className="border p-2 text-center">{index + 1}</td>
                    <td className="border p-2">{report.agency?.agency_name}</td>
                    <td className="border p-2">{report.year}</td>
                    <td className="border p-2">{report.study_name}</td>
                    <td className="border p-2">{report.study_description}</td>
                    <td className="border p-2">
                      {report.completion_date ? new Date(report.completion_date).toLocaleDateString() : '-'}
                    </td>
                    <td className="border p-2 text-center">
                      <div className="flex justify-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => router.get(route('scoping-study-reports.edit', report.id))}
                        >
                          <Pencil size={14} />
                        </Button>

                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => {
                            if (confirm('Are you sure you want to delete this report?')) {
                              router.delete(route('scoping-study-reports.destroy', report.id));
                            }
                          }}
                        >
                          <Trash size={14} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center p-3 text-gray-500">
                    No data found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
