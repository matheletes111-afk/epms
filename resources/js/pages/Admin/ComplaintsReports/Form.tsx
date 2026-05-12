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
    complaints_received: report?.complaints_received || "",
    qualified_for_investigation: report?.qualified_for_investigation || "",
    information_enrichment: report?.information_enrichment || "",
    administrative_enquiry: report?.administrative_enquiry || "",
    share_for_action: report?.share_for_action || "",
    information_gathering: report?.information_gathering || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    report?.id
      ? put(route("complaints-reports.update", report.id))
      : post(route("complaints-reports.store"));
  };

  return (
    <AppLayout>
      <Head title={report ? "Edit Complaints Report" : "Create Complaints Report"} />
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
              "complaints_received",
              "qualified_for_investigation",
              "information_enrichment",
              "administrative_enquiry",
              "share_for_action",
              "information_gathering",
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

            {/* Buttons */}
            <div className="flex gap-4 mt-2">
              <Button type="submit" disabled={processing} className="w-1/2">
                {report ? "Update" : "Create"}
              </Button>
              <Link href={route("complaints-reports.index")} className="w-1/2">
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
