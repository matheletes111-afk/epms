import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Trash, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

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

interface ResearchReportsProps {
    researchReports: ResearchReport[];
}

export default function Index({ researchReports }: ResearchReportsProps) {
    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this research report?")) {
            router.delete(route('research-reports.destroy', id), {
                onSuccess: () => {
                    console.log("Research report deleted successfully.");
                },
                onError: (errors: any) => {
                    console.error("Delete Error:", errors);
                }
            });
        }
    };

    return (
        <AppLayout>
            <Head title="Research Reports" />
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Research Reports</h1>
                    <Link href={route('research-reports.create')}>
                         <Button
                            size="sm"
                            variant="outline"
                            aria-label="Create Research Report"
                            className="flex items-center gap-2 border-none bg-transparent shadow-none hover:bg-blue-50"
                        >
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500">
                                <Plus className="w-4 h-4 text-white" />
                            </span>
                            <span className="text-blue-600 font-semibold">ADD</span>
                        </Button>
                    </Link>
                </div>
                <div className="overflow-x-auto bg-white shadow rounded">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 text-left text-sm font-medium w-[80px]">ID</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Year</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Agency</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Title</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Issues</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Created At</th>
                                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {researchReports.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="text-center text-gray-500 px-4 py-6">
                                        No research reports found.
                                    </td>
                                </tr>
                            ) : (
                                researchReports.map((report: ResearchReport) => (
                                    <tr key={report.id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-2 font-medium">{report.id}</td>
                                        <td className="px-4 py-2">{report.year}</td>
                                        <td className="px-4 py-2">{report.agency?.agency_name || 'N/A'}</td>
                                        <td className="px-4 py-2">{report.title}</td>
                                        <td className="px-4 py-2 max-w-xs truncate" title={report.issues}>
                                            {report.issues.length > 50 ? `${report.issues.substring(0, 50)}...` : report.issues}
                                        </td>
                                        <td className="px-4 py-2">{new Date(report.created_at).toLocaleDateString()}</td>
                                        <td className="px-4 py-2 flex justify-end space-x-3">
                                            <Link href={route('research-reports.edit', report.id)}>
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
                                                onClick={() => handleDelete(report.id)}
                                                className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                                type="button"
                                            >
                                                <Trash className="w-4 h-4 text-gray-500" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}