"use client";

import AppLayout from "@/layouts/app-layout";
import { Head, Link, useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import InputError from "@/components/input-error";

export default function Form({ report, agencies }: any) {
  const { data, setData, post, put, processing, errors } = useForm({
    agency_id: report?.agency_id?.toString() || "",
    year: report?.year || "",
    cases_investigated: report?.cases_investigated || "",
    individuals_implicated: report?.individuals_implicated || "",
    individuals_convicted: report?.individuals_convicted || "",
    restitutions_ordered: report?.restitutions_ordered || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    report?.id
      ? put(route("case-investigation-reports.update", report.id))
      : post(route("case-investigation-reports.store"));
  };

  return (
    <AppLayout>
      <Head title={report ? "Edit Case Investigation Report" : "Create Case Investigation Report"} />
      <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
        <div className="p-4 rounded-xl flex justify-center">
          <form className="flex flex-col gap-6 w-full max-w-2xl" onSubmit={handleSubmit}>
            {/* Year */}
            <div className="grid gap-2">
              <Label htmlFor="year">Year</Label>
              <Select
                value={data.year}
                onValueChange={(value) => setData("year", value)}
                disabled={processing}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select year" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 51 }, (_, i) => 2000 + i).map((y) => (
                    <SelectItem key={y} value={y.toString()}>
                      {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <InputError message={errors.year} />
            </div>

            {/* Agency */}
            <div className="grid gap-2">
              <Label htmlFor="agency_id">Agency</Label>
              <Select
                value={data.agency_id}
                onValueChange={(value) => setData("agency_id", value)}
                disabled={processing}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select agency" />
                </SelectTrigger>
                <SelectContent>
                  {agencies.map((a: any) => (
                    <SelectItem key={a.id} value={a.id.toString()}>
                      {a.agency_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <InputError message={errors.agency_id} />
            </div>

            {/* Other Inputs */}
            {[
              "cases_investigated",
              "individuals_implicated",
              "individuals_convicted",
              "restitutions_ordered",
            ].map((field) => (
              <div key={field} className="grid gap-2">
                <Label htmlFor={field}>
                  {field.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                </Label>
                <Input
                  id={field}
                  value={(data as any)[field]}
                  onChange={(e) => setData(field, e.target.value)}
                  placeholder={`Enter ${field.replace(/_/g, " ")}`}
                />
                <InputError message={(errors as any)[field]} />
              </div>
            ))}

            <div className="flex gap-4 mt-2">
              <Button type="submit" disabled={processing} className="w-1/2">
                {report ? "Update" : "Create"}
              </Button>
              <Link href={route("case-investigation-reports.index")} className="w-1/2">
                <Button type="button" variant="outline" className="w-full">
                  Cancel
                </Button>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
