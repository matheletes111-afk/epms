// resources/js/Pages/Admin/PerformanceKeyresults/Index.tsx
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

interface PerformanceKeyresultIndexProps {
    keyResults: Array<{
        performance_key_results_id: number;
        key_result: string;
        key_result_description: string;
        PerformanceObjective: {
            objective_description: string;
            five_year_plan?: {
                five_year_plan_name: string;
            };
            strategy_key_result?: {
                key_result: string;
            };
        };
        financialYear: {
            fiscal_year: string;
        };
    }>;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Performance Key Results',
        href: '/performance-keyresults',
    },
];

export default function PerformanceKeyresultIndex({ keyResults }: PerformanceKeyresultIndexProps) {

    console.log(keyResults);

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this item?")) {
            router.delete(route('performance-keyresults.destroy', id), {
                onSuccess: () => {
                    console.log("Deleted Successfully");
                },
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onError: (errors: any) => {
                    console.error("Delete Error:", errors);
                },
            });
        }
    };

    const truncateText = (text: string, maxWords: number) => {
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

    return (
        <AppLayout>
            <Head title="Performance Key Results" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex justify-end">
                    <Link href={route('performance-keyresults.create')}>
                        <Button size="icon" variant="outline" aria-label="Create Performance Key Result">
                            <Plus className="w-5 h-5" />
                        </Button>
                    </Link>
                </div>

                <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                    <Table>
                        <TableCaption>A list of your performance key results.</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">IDs</TableHead>
                                <TableHead>Five year plan</TableHead>
                                <TableHead>Financial Year</TableHead>
                                <TableHead>Objective</TableHead>
                                <TableHead>Key Result</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {keyResults.map((kr) => (
                                <TableRow key={kr.performance_key_results_id}>
                                    <TableCell className="font-medium">{kr.performance_key_results_id}</TableCell>
                                    <TableCell>{truncateText(kr.performance_objective?.five_year_plan?.five_year_plan_name || '', 3)}</TableCell>
                                    <TableCell>{kr.financial_year?.fiscal_year}</TableCell>
                                    <TableCell>{truncateText(kr.performance_objective?.strategy_key_result?.key_result || '', 3)}</TableCell>
                                    <TableCell>{truncateText(kr.key_result, 3)}</TableCell>
                                    <TableCell>{truncateText(kr.key_result_description, 3)}</TableCell>
                                    <TableCell>{truncateText(kr.PerformanceObjective?.objective_description || '', 3)}</TableCell>
                                    <TableCell className="text-right">
                                        <Link href={route('performance-keyresults.edit', kr.performance_key_results_id)}>
                                            <Button size="icon" variant="outline" aria-label="Edit">
                                                <Pencil className="w-4 h-4" />
                                            </Button>
                                        </Link>
                                        &nbsp;
                                        <Button size="icon" variant="destructive" aria-label="Delete" onClick={() => handleDelete(kr.performance_key_results_id)}>
                                            <Trash className="w-4 h-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </AppLayout>
    );
}