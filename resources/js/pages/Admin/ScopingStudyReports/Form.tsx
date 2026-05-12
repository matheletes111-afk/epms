"use client";

import AppLayout from "@/layouts/app-layout";
import { Head, Link, useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import InputError from "@/components/input-error";

export default function Form({ report, agencies }: any) {
  const { data, setData, post, put, processing, errors } = useForm({
    year: report?.year || "",
    agency_id: report?.agency_id?.toString() || "",
    study_name: report?.study_name || "",
    study_description: report?.study_description || "",
    completion_date: report?.completion_date || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    report?.id
      ? put(route("scoping-study-reports.update", report.id))
      : post(route("scoping-study-reports.store"));
  };

  return (
    <AppLayout>
      <Head title={report ? "Edit Scoping Study Report" : "Create Scoping Study Report"} />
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

            {/* Study Name */}
            <div className="grid gap-2">
              <Label htmlFor="study_name">Study Name</Label>
              <Input
                id="study_name"
                value={data.study_name}
                onChange={(e) => setData("study_name", e.target.value)}
                placeholder="Enter study name"
              />
              <InputError message={errors.study_name} />
            </div>

            {/* Study Description */}
            <div className="grid gap-2">
              <Label htmlFor="study_description">Study Description</Label>
              <Textarea
                id="study_description"
                value={data.study_description}
                onChange={(e) => setData("study_description", e.target.value)}
                rows={4}
                placeholder="Enter study description"
              />
              <InputError message={errors.study_description} />
            </div>

            {/* Completion Date */}
            <div className="grid gap-2">
              <Label htmlFor="completion_date">Completion Date</Label>
              <Input
                type="date"
                id="completion_date"
                value={data.completion_date}
                onChange={(e) => setData("completion_date", e.target.value)}
              />
              <InputError message={errors.completion_date} />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-2">
              <Button type="submit" disabled={processing} className="w-1/2">
                {report ? "Update" : "Create"}
              </Button>
              <Link href={route("scoping-study-reports.index")} className="w-1/2">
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
