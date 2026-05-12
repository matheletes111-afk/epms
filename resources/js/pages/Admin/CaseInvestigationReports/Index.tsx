import React, { useState } from "react";
import { router, usePage } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { Button } from "@/components/ui/button";
import { Plus, Pencil, Trash } from "lucide-react";

export default function Index() {
  const { reports, agencies, filters } = usePage().props as any;

  const [year, setYear] = useState(filters.year || "");
  const [agencyId, setAgencyId] = useState(filters.agency_id || "");

  const handleFilter = () => {
    router.get(route("case-investigation-reports.index"), { year, agency_id: agencyId });
  };

  const handleClear = () => {
    setYear("");
    setAgencyId("");
    router.get(route("case-investigation-reports.index"));
  };

  return (
    <AppLayout title="Case Investigation Report">
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-4">Case Investigation Report</h2>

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
              onClick={() => router.get(route("case-investigation-reports.create"))}
            >
              <Plus size={16} /> Add
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto border rounded-lg">
          <table className="min-w-full border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Sl. No</th>
                <th className="border p-2">Agency</th>
                <th className="border p-2">Year</th>
                <th className="border p-2">No. of Cases Investigated</th>
                <th className="border p-2">Individuals Implicated</th>
                <th className="border p-2">Individuals Convicted</th>
                <th className="border p-2">Restitutions Ordered</th>
                <th className="border p-2 w-28">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.length > 0 ? (
                reports.map((r: any, i: number) => (
                  <tr key={r.id}>
                    <td className="border p-2 text-center">{i + 1}</td>
                    <td className="border p-2">{r.agency?.agency_name}</td>
                    <td className="border p-2">{r.year}</td>
                    <td className="border p-2">{r.cases_investigated}</td>
                    <td className="border p-2">{r.individuals_implicated}</td>
                    <td className="border p-2">{r.individuals_convicted}</td>
                    <td className="border p-2">{r.restitutions_ordered}</td>
                    <td className="border p-2 text-center">
                      <div className="flex justify-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => router.get(route("case-investigation-reports.edit", r.id))}
                        >
                          <Pencil size={14} />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => {
                            if (confirm("Are you sure want to delete?"))
                              router.delete(route("case-investigation-reports.destroy", r.id));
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
                  <td colSpan={8} className="p-3 text-center text-gray-500">
                    No data found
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
