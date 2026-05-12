import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Button } from "@/components/ui/button";
import { router } from '@inertiajs/react';
import { Pencil, Trash, Download } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Assessment List',
        href: '/assessments',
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
    created_on: string;
}

interface AssessmentsProps {
    assessments: Assessment[];
}

export default function Assessments({ assessments }: AssessmentsProps) {
    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this assessment?")) {
            router.delete(route('assessments.destroy', id), {
                onSuccess: () => {
                    console.log("Assessment deleted successfully.");
                },
                onError: (errors) => {
                    console.error("Delete Error:", errors);
                }
            });
        }
    };

    const handleExport = () => {
        window.location.href = route('assessment.export');
    };

    const dimensions = [
        { name: 'Independence & Status', prefix: 'independence_status' },
        { name: 'Financial & Human Resources', prefix: 'financial_resources' },
        { name: 'Accountability & Integrity', prefix: 'accountability_integrity' },
        { name: 'Detection, Investigation & Prosecution', prefix: 'detection_investigation' },
        { name: 'Prevention, Outreach and Education', prefix: 'prevention_outreach' },
        { name: 'Cooperation & External Relations', prefix: 'cooperation_relations' }
    ];

    return (
        <AppLayout>
            <Head title="Assessment List" />
            <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">ACA Strengthening Initiative Assessment</h1>
                    <div className="flex gap-2">
                        <Button
                            onClick={handleExport}
                            variant="outline"
                            className="flex items-center gap-2"
                        >
                            <Download className="w-4 h-4" />
                            Export to Excel
                        </Button>
                        {/* <Link href={route('assessments.create')}>
                            <Button className="flex items-center gap-2">
                                Add New Assessment
                            </Button>
                        </Link> */}
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow overflow-hidden">
                    {assessments.length === 0 ? (
                        <div className="text-center text-gray-500 p-8">
                            No assessments found.
                        </div>
                    ) : (
                        assessments.map((assessment) => (
                            <div key={assessment.assessment_id} className="border-b last:border-b-0">
                                <div className="bg-gray-50 px-6 py-3">
                                    <h3 className="text-lg font-semibold">Assessment Year: {assessment.assessment_year}</h3>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-gray-100">
                                            <tr>
                                                <th className="px-4 py-2 text-left font-medium">Dimension</th>
                                                <th className="px-4 py-2 text-center font-medium">No of Indicators</th>
                                                <th className="px-4 py-2 text-center font-medium">High</th>
                                                <th className="px-4 py-2 text-center font-medium">Moderate</th>
                                                <th className="px-4 py-2 text-center font-medium">Low</th>
                                                {/* <th className="px-4 py-2 text-center font-medium">Actions</th> */}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {dimensions.map((dimension) => (
                                                <tr key={dimension.prefix} className="border-t hover:bg-gray-50">
                                                    <td className="px-4 py-2 font-medium">{dimension.name}</td>
                                                    <td className="px-4 py-2 text-center">
                                                        {assessment[`${dimension.prefix}_no_indicators` as keyof Assessment]}
                                                    </td>
                                                    <td className="px-4 py-2 text-center">
                                                        {assessment[`${dimension.prefix}_high` as keyof Assessment]}
                                                    </td>
                                                    <td className="px-4 py-2 text-center">
                                                        {assessment[`${dimension.prefix}_moderate` as keyof Assessment]}
                                                    </td>
                                                    <td className="px-4 py-2 text-center">
                                                        {assessment[`${dimension.prefix}_low` as keyof Assessment]}
                                                    </td>
                                                    {/* <td className="px-4 py-2 text-center">
                                                        <div className="flex justify-center space-x-2">
                                                            <Link href={route('assessments.edit', assessment.assessment_id)}>
                                                                <button
                                                                    aria-label="Edit"
                                                                    className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                                    type="button"
                                                                >
                                                                    <Pencil className="w-4 h-4 text-gray-500" />
                                                                </button>
                                                            </Link>
                                                            <button
                                                                aria-label="Delete"
                                                                onClick={() => handleDelete(assessment.assessment_id)}
                                                                className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                                type="button"
                                                            >
                                                                <Trash className="w-4 h-4 text-gray-500" />
                                                            </button>
                                                        </div>
                                                    </td> */}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </AppLayout>
    );
}