// resources/js/Pages/Admin/PerformanceKpis/Index.tsx
import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { router } from '@inertiajs/react';
import React from 'react';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHeader,
    TableHead,
    TableRow,
} from "@/components/ui/table";
import { Pencil, Trash, Plus } from 'lucide-react';

interface PerformanceKpiIndexProps {
    kpis: Array<{
        performance_kpis_id: number;
        key_performance_indicator: string;
        kpi_description: string;
        kpi_weightage: number;
        target_value: string;
        review_status: number;
        performanceKeyResult: {
            key_result: string;
            financialYear: {
                fiscal_year: string;
            };
            performanceObjective: {
                fiveYearPlan: {
                    five_year_plan_name: string;
                };
                strategyKeyResult: {
                    key_result: string;
                };
            };
        };
        creator: {
            name: string;
        };
        reviewer: {
            name: string;
        } | null;
    }>;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Performance KPIs',
        href: '/performance-kpis',
    },
];

export default function PerformanceKpiIndex({ kpis }: PerformanceKpiIndexProps) {
    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this KPI?")) {
            router.delete(route('performance-kpis.destroy', id), {
                onSuccess: () => {
                    console.log("KPI deleted successfully");
                },
                onError: (errors) => {
                    console.error("Delete Error:", errors);
                },
            });
        }
    };

    const truncateText = (text: string | undefined, maxWords: number) => {
        if (!text) return '';
        
        const words = text.split(' ');
        if (words.length <= maxWords) {
            return text;
        }

        const chunks = [];
        for (let i = 0; i < words.length; i += maxWords) {
            chunks.push(words.slice(i, i + maxWords).join(' '));
        }

        return chunks.map((chunk, index) => (
            <React.Fragment key={index}>
                {chunk}
                {index < chunks.length - 1 && <br />}
            </React.Fragment>
        ));
    };

    const getReviewStatus = (status: number | null) => {
        switch (status) {
            case 1: return 'Approved';
            case 2: return 'Rejected';
            case 3: return 'Pending Review';
            default: return 'Not Submitted';
        }
    };

    console.log(kpis);
    

    return (
        <AppLayout>
  <Head title="Performance KPIs" />
  <div className="p-6 space-y-4">
    <div className="flex justify-between items-center">
      <h1 className="text-2xl font-bold">Performance KPIs</h1>
      {/* Replace only this part inside the top bar */}
<Link href={route('performance-kpis.create')}>
  <button
    type="button"
    className="inline-flex items-center space-x-2"
  >
    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 hover:bg-blue-600 text-white">
      <Plus className="w-4 h-4" />
    </span>
    <span className="text-blue-600 font-semibold">ADD</span>
  </button>
</Link>

    </div>

    <div className="overflow-x-auto bg-white shadow rounded">
      <table className="min-w-full divide-y divide-gray-200">
        <caption className="text-gray-500 text-sm pb-2 text-left px-4 pt-4">
          A list of your performance KPIs.
        </caption>
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left text-sm font-medium w-[80px]">ID</th>
            <th className="px-4 py-2 text-left text-sm font-medium">Five Year Plan</th>
            <th className="px-4 py-2 text-left text-sm font-medium">Key Result</th>
            <th className="px-4 py-2 text-left text-sm font-medium">KPI</th>
            <th className="px-4 py-2 text-left text-sm font-medium">Weightage</th>
            <th className="px-4 py-2 text-left text-sm font-medium">Target</th>
            <th className="px-4 py-2 text-left text-sm font-medium">Status</th>
            <th className="px-4 py-2 text-left text-sm font-medium">Created By</th>
            <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {kpis.length === 0 ? (
            <tr>
              <td colSpan={9} className="text-center text-gray-500 px-4 py-6">
                No performance KPIs found.
              </td>
            </tr>
          ) : (
            kpis.map((kpi) => (
              <tr key={kpi.performance_kpis_id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2 font-medium">{kpi.performance_kpis_id}</td>
                <td className="px-4 py-2">
                  {truncateText(kpi.performance_key_result?.performance_objective?.five_year_plan?.five_year_plan_name, 3)}
                </td>
                <td className="px-4 py-2">
                  {truncateText(kpi.performance_key_result?.key_result, 3)}
                </td>
                <td className="px-4 py-2">
                  {truncateText(kpi.key_performance_indicator, 5)}
                </td>
                <td className="px-4 py-2">{kpi.kpi_weightage}%</td>
                <td className="px-4 py-2">{kpi.target_value}</td>
                <td className="px-4 py-2">{getReviewStatus(kpi.review_status)}</td>
                <td className="px-4 py-2">{kpi.creator?.name}</td>
                <td className="px-4 py-2 flex justify-end space-x-3">
                  <Link href={route('performance-kpis.edit', kpi.performance_kpis_id)}>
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
                    onClick={() => handleDelete(kpi.performance_kpis_id)}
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