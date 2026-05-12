"use client";

import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Agency {
    id: number;
    agency_name: string;
}

interface ResearchReport {
    id: number;
    year: string;
    agency_id: number;
    title: string;
    issues: string;
    recommendation: string;
    created_at: string;
    updated_at: string;
    agency?: Agency;
}

interface ResearchReportsFormProps {
    authUserId: number;
    researchReport?: ResearchReport | null;
    agencies: Agency[];
}

export default function ResearchReportsForm({ authUserId, researchReport, agencies }: ResearchReportsFormProps) {
    const { data, setData, post, put, processing, errors } = useForm({
        year: researchReport?.year || '',
        agency_id: researchReport?.agency_id || '',
        title: researchReport?.title || '',
        issues: researchReport?.issues || '',
        recommendation: researchReport?.recommendation || '',
        created_by: authUserId
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (researchReport && researchReport.id) {
            put(route('research-reports.update', { research_report: researchReport.id }), {
                ...data,
            });
        } else {
            post(route('research-reports.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={researchReport ? "Edit Research Report" : "Create Research Report"} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="p-4 rounded-xl flex justify-center">
                    <form className="flex flex-col gap-6 w-full max-w-2xl" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            {/* Year */}
                            <div className="grid gap-2">
                                <Label htmlFor="year">Year</Label>
                                <Input
                                    id="year"
                                    type="text"
                                    required
                                    maxLength={100}
                                    value={data.year}
                                    onChange={(e) => setData('year', e.target.value)}
                                    placeholder="Enter year"
                                    disabled={processing}
                                />
                                <InputError message={errors.year} />
                            </div>

                            {/* Agency */}
                            <div className="grid gap-2">
                                <Label htmlFor="agency_id">Agency</Label>
                                <Select
                                    value={data.agency_id.toString()}
                                    onValueChange={(value) => setData('agency_id', parseInt(value))}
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
                                    type="text"
                                    required
                                    maxLength={255}
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    placeholder="Enter report title"
                                    disabled={processing}
                                />
                                <InputError message={errors.title} />
                            </div>

                            {/* Issues */}
                            <div className="grid gap-2">
                                <Label htmlFor="issues">Issues</Label>
                                <Textarea
                                    id="issues"
                                    required
                                    value={data.issues}
                                    onChange={(e) => setData('issues', e.target.value)}
                                    placeholder="Describe the issues"
                                    disabled={processing}
                                    rows={4}
                                />
                                <InputError message={errors.issues} />
                            </div>

                            {/* Recommendation */}
                            <div className="grid gap-2">
                                <Label htmlFor="recommendation">Recommendation</Label>
                                <Textarea
                                    id="recommendation"
                                    required
                                    value={data.recommendation}
                                    onChange={(e) => setData('recommendation', e.target.value)}
                                    placeholder="Provide recommendations"
                                    disabled={processing}
                                    rows={4}
                                />
                                <InputError message={errors.recommendation} />
                            </div>

                            <div className="flex gap-4 mt-2">
                                <div className="w-1/2">
                                    <Button
                                        type="submit"
                                        className="rounded-full text-xs py-1.5 h-8 w-full"
                                        disabled={processing || !data.year || !data.agency_id || !data.title || !data.issues || !data.recommendation}
                                    >
                                        {processing
                                            ? (researchReport ? 'Updating...' : 'Creating...')
                                            : (researchReport ? 'Update' : 'Create')}
                                    </Button>
                                </div>
                                <div className="w-1/2">
                                    <Link href={route('research-reports.index')}>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            className="rounded-full text-xs py-1.5 h-8 w-full"
                                            disabled={processing}
                                        >
                                            Cancel
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}