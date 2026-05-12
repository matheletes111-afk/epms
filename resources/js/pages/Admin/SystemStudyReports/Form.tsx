"use client";

import AppLayout from "@/layouts/app-layout";
import { Head, Link, useForm } from "@inertiajs/react";
import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Agency {
  id: number;
  agency_name: string;
}

interface SystemStudyReport {
  id: number;
  year: string;
  agency_id: number;
  title: string;
  issues: string;
  recommendation: string;
}

interface Props {
  authUserId: number;
  systemStudyReport?: SystemStudyReport | null;
  agencies: Agency[];
}

export default function SystemStudyReportsForm({
  authUserId,
  systemStudyReport,
  agencies,
}: Props) {
  const { data, setData, post, put, processing, errors } = useForm({
    year: systemStudyReport?.year || "",
    agency_id: systemStudyReport?.agency_id?.toString() || "", // 🔧 FIXED
    title: systemStudyReport?.title || "",
    issues: systemStudyReport?.issues || "",
    recommendation: systemStudyReport?.recommendation || "",
    created_by: authUserId,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (systemStudyReport?.id) {
      put(route("system-study-reports.update", systemStudyReport.id));
    } else {
      post(route("system-study-reports.store"));
    }
  };

  return (
    <AppLayout>
      <Head
        title={
          systemStudyReport
            ? "Edit System Study Report"
            : "Create System Study Report"
        }
      />
      <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
        <div className="p-4 rounded-xl flex justify-center">
          <form
            className="flex flex-col gap-6 w-full max-w-2xl"
            onSubmit={handleSubmit}
          >
            <div className="grid gap-6">
              {/* Year */}
             <div className="grid gap-2">
				  <Label htmlFor="year">Year</Label>
				  <Select
				    value={data.year.toString()}
				    onValueChange={(value) => setData("year", value)}
				    disabled={processing}
				  >
				    <SelectTrigger>
				      <SelectValue placeholder="Select year" />
				    </SelectTrigger>
				    <SelectContent>
				      {Array.from({ length: 51 }, (_, i) => 2000 + i).map((year) => (
				        <SelectItem key={year} value={year.toString()}>
				          {year}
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
                    {agencies.map((agency) => (
                      <SelectItem key={agency.id} value={agency.id.toString()}>
                        {agency.agency_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <InputError message={errors.agency_id} />
              </div>

              {/* Title */}
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={data.title}
                  onChange={(e) => setData("title", e.target.value)}
                  placeholder="Enter title"
                  disabled={processing}
                />
                <InputError message={errors.title} />
              </div>

              {/* Issues */}
              <div className="grid gap-2">
                <Label htmlFor="issues">Issues</Label>
                <Textarea
                  id="issues"
                  value={data.issues}
                  onChange={(e) => setData("issues", e.target.value)}
                  rows={4}
                  placeholder="Describe the issues"
                  disabled={processing}
                />
                <InputError message={errors.issues} />
              </div>

              {/* Recommendations */}
              <div className="grid gap-2">
                <Label htmlFor="recommendation">Recommendations</Label>
                <Textarea
                  id="recommendation"
                  value={data.recommendation}
                  onChange={(e) => setData("recommendation", e.target.value)}
                  rows={4}
                  placeholder="Provide recommendations"
                  disabled={processing}
                />
                <InputError message={errors.recommendation} />
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mt-2">
                <Button type="submit" disabled={processing} className="w-1/2">
                  {processing
                    ? systemStudyReport
                      ? "Updating..."
                      : "Creating..."
                    : systemStudyReport
                    ? "Update"
                    : "Create"}
                </Button>
                <Link href={route("system-study-reports.index")} className="w-1/2">
                  <Button type="button" variant="outline" className="w-full">
                    Cancel
                  </Button>
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
