import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create Assessment',
        href: '/assessments/create',
    },
];

interface Assessment {
    assessment_id: number;
    assessment_year: number;
    independence_status_no_indicators: number;
    independence_status_high: number;
    independence_status_moderate: number;
    independence_status_low: number;
    financial_resources_no_indicators: number;
    financial_resources_high: number;
    financial_resources_moderate: number;
    financial_resources_low: number;
    accountability_integrity_no_indicators: number;
    accountability_integrity_high: number;
    accountability_integrity_moderate: number;
    accountability_integrity_low: number;
    detection_investigation_no_indicators: number;
    detection_investigation_high: number;
    detection_investigation_moderate: number;
    detection_investigation_low: number;
    prevention_outreach_no_indicators: number;
    prevention_outreach_high: number;
    prevention_outreach_moderate: number;
    prevention_outreach_low: number;
    cooperation_relations_no_indicators: number;
    cooperation_relations_high: number;
    cooperation_relations_moderate: number;
    cooperation_relations_low: number;
}

export default function AssessmentCreate({ assessment }: { assessment?: Assessment }) {
    const { data, setData, post, put, processing, errors } = useForm({
        assessment_year: assessment?.assessment_year || new Date().getFullYear(),
        independence_status_no_indicators: assessment?.independence_status_no_indicators || 0,
        independence_status_high: assessment?.independence_status_high || 0,
        independence_status_moderate: assessment?.independence_status_moderate || 0,
        independence_status_low: assessment?.independence_status_low || 0,
        financial_resources_no_indicators: assessment?.financial_resources_no_indicators || 0,
        financial_resources_high: assessment?.financial_resources_high || 0,
        financial_resources_moderate: assessment?.financial_resources_moderate || 0,
        financial_resources_low: assessment?.financial_resources_low || 0,
        accountability_integrity_no_indicators: assessment?.accountability_integrity_no_indicators || 0,
        accountability_integrity_high: assessment?.accountability_integrity_high || 0,
        accountability_integrity_moderate: assessment?.accountability_integrity_moderate || 0,
        accountability_integrity_low: assessment?.accountability_integrity_low || 0,
        detection_investigation_no_indicators: assessment?.detection_investigation_no_indicators || 0,
        detection_investigation_high: assessment?.detection_investigation_high || 0,
        detection_investigation_moderate: assessment?.detection_investigation_moderate || 0,
        detection_investigation_low: assessment?.detection_investigation_low || 0,
        prevention_outreach_no_indicators: assessment?.prevention_outreach_no_indicators || 0,
        prevention_outreach_high: assessment?.prevention_outreach_high || 0,
        prevention_outreach_moderate: assessment?.prevention_outreach_moderate || 0,
        prevention_outreach_low: assessment?.prevention_outreach_low || 0,
        cooperation_relations_no_indicators: assessment?.cooperation_relations_no_indicators || 0,
        cooperation_relations_high: assessment?.cooperation_relations_high || 0,
        cooperation_relations_moderate: assessment?.cooperation_relations_moderate || 0,
        cooperation_relations_low: assessment?.cooperation_relations_low || 0,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (assessment && assessment.assessment_id) {
            put(route('assessments.update', { assessment: assessment.assessment_id }), {
                ...data,
            });
        } else {
            post(route('assessments.store'), data);
        }
    };

    const dimensions = [
        {
            name: 'Independence & Status',
            prefix: 'independence_status'
        },
        {
            name: 'Financial & Human Resources',
            prefix: 'financial_resources'
        },
        {
            name: 'Accountability & Integrity',
            prefix: 'accountability_integrity'
        },
        {
            name: 'Detection, Investigation & Prosecution',
            prefix: 'detection_investigation'
        },
        {
            name: 'Prevention, Outreach & Education',
            prefix: 'prevention_outreach'
        },
        {
            name: 'Cooperation & External Relations',
            prefix: 'cooperation_relations'
        }
    ];

    return (
        <AppLayout>
            <Head title={assessment ? "Edit Assessment" : "Create Assessment"} />
            <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">
                        {assessment ? "Edit Assessment" : "New Assessment Data"}
                    </h1>
                    <Link href={route('assessments.index')}>
                        <Button variant="outline">Back to Assessments</Button>
                    </Link>
                </div>

                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="assessment_year">Assessment Year</Label>
                            <Input
                                id="assessment_year"
                                type="number"
                                min="2000"
                                max="2100"
                                required
                                value={data.assessment_year}
                                onChange={(e) => setData('assessment_year', parseInt(e.target.value))}
                                className="w-full"
                            />
                            <InputError message={errors.assessment_year} />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full border-collapse border border-gray-300">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="border border-gray-300 px-4 py-2 font-semibold">Dimension</th>
                                    <th className="border border-gray-300 px-4 py-2 font-semibold">No of Indicators</th>
                                    <th className="border border-gray-300 px-4 py-2 font-semibold">High</th>
                                    <th className="border border-gray-300 px-4 py-2 font-semibold">Moderate</th>
                                    <th className="border border-gray-300 px-4 py-2 font-semibold">Low</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dimensions.map((dimension) => (
                                    <tr key={dimension.prefix}>
                                        <td className="border border-gray-300 px-4 py-2 font-medium">
                                            {dimension.name}
                                        </td>
                                        <td className="border border-gray-300 px-4 py-2">
                                            <Input
                                                type="number"
                                                min="0"
                                                required
                                                value={data[`${dimension.prefix}_no_indicators` as keyof typeof data]}
                                                onChange={(e) => setData(`${dimension.prefix}_no_indicators` as keyof typeof data, parseInt(e.target.value))}
                                                className="w-full"
                                            />
                                            <InputError message={errors[`${dimension.prefix}_no_indicators` as keyof typeof errors]} />
                                        </td>
                                        <td className="border border-gray-300 px-4 py-2">
                                            <Input
                                                type="number"
                                                min="0"
                                                required
                                                value={data[`${dimension.prefix}_high` as keyof typeof data]}
                                                onChange={(e) => setData(`${dimension.prefix}_high` as keyof typeof data, parseInt(e.target.value))}
                                                className="w-full"
                                            />
                                            <InputError message={errors[`${dimension.prefix}_high` as keyof typeof errors]} />
                                        </td>
                                        <td className="border border-gray-300 px-4 py-2">
                                            <Input
                                                type="number"
                                                min="0"
                                                required
                                                value={data[`${dimension.prefix}_moderate` as keyof typeof data]}
                                                onChange={(e) => setData(`${dimension.prefix}_moderate` as keyof typeof data, parseInt(e.target.value))}
                                                className="w-full"
                                            />
                                            <InputError message={errors[`${dimension.prefix}_moderate` as keyof typeof errors]} />
                                        </td>
                                        <td className="border border-gray-300 px-4 py-2">
                                            <Input
                                                type="number"
                                                min="0"
                                                required
                                                value={data[`${dimension.prefix}_low` as keyof typeof data]}
                                                onChange={(e) => setData(`${dimension.prefix}_low` as keyof typeof data, parseInt(e.target.value))}
                                                className="w-full"
                                            />
                                            <InputError message={errors[`${dimension.prefix}_low` as keyof typeof errors]} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex gap-4 justify-end">
                        <Link href={route('assessments.index')}>
                            <Button
                                type="button"
                                variant="outline"
                                disabled={processing}
                            >
                                Cancel
                            </Button>
                        </Link>
                        <Button
                            type="submit"
                            disabled={processing}
                        >
                            {processing
                                ? (assessment ? 'Updating...' : 'Creating...')
                                : (assessment ? 'Update' : 'Save')}
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}