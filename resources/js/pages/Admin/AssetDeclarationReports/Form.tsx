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
    year: report?.year || "",
    agency_id: report?.agency_id?.toString() || "",
    person_covered: report?.person_covered || "",
    declarants: report?.declarants || "",
    late_declarants: report?.late_declarants || "",
    non_declarants: report?.non_declarants || "",
    compliance: report?.compliance || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    report?.id
      ? put(route("asset-declaration-reports.update", report.id))
      : post(route("asset-declaration-reports.store"));
  };

  return (
    <AppLayout>
      <Head title={report ? "Edit Asset Declaration Report" : "Create Asset Declaration Report"} />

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

            {/* Person Covered */}
            <div className="grid gap-2">
              <Label htmlFor="person_covered">Person Covered</Label>
              <Input
                id="person_covered"
                value={data.person_covered}
                onChange={(e) => setData("person_covered", e.target.value)}
                placeholder="Enter person covered"
              />
              <InputError message={errors.person_covered} />
            </div>

            {/* Declarants */}
            <div className="grid gap-2">
              <Label htmlFor="declarants">Declarants</Label>
              <Input
                id="declarants"
                value={data.declarants}
                onChange={(e) => setData("declarants", e.target.value)}
                placeholder="Enter declarants"
              />
              <InputError message={errors.declarants} />
            </div>

            {/* Late Declarants */}
            <div className="grid gap-2">
              <Label htmlFor="late_declarants">Late Declarants</Label>
              <Input
                id="late_declarants"
                value={data.late_declarants}
                onChange={(e) => setData("late_declarants", e.target.value)}
                placeholder="Enter late declarants"
              />
              <InputError message={errors.late_declarants} />
            </div>

            {/* Non Declarants */}
            <div className="grid gap-2">
              <Label htmlFor="non_declarants">Non Declarants</Label>
              <Input
                id="non_declarants"
                value={data.non_declarants}
                onChange={(e) => setData("non_declarants", e.target.value)}
                placeholder="Enter non declarants"
              />
              <InputError message={errors.non_declarants} />
            </div>

            {/* Compliance */}
            <div className="grid gap-2">
              <Label htmlFor="compliance">Compliance</Label>
              <Input
                id="compliance"
                value={data.compliance}
                onChange={(e) => setData("compliance", e.target.value)}
                placeholder="Enter compliance"
              />
              <InputError message={errors.compliance} />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-2">
              <Button type="submit" disabled={processing} className="w-1/2">
                {report ? "Update" : "Create"}
              </Button>
              <Link href={route("asset-declaration-reports.index")} className="w-1/2">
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
