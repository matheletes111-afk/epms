import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import InputError from '@/components/input-error';

export default function ReviewSubmittedForm({
    kpi,
    department_id,
    division_id,
    plan_id,
    financial_year_id
}) {
    const { data, setData, post, processing, errors } = useForm({
        review_status: kpi.review_status || '',
        remarks: kpi.remarks || '',
    });
    console.log('kpi', kpi);

    // performance_key_result.performance_objective.five_year_plan.five_year_plan_name
    // performance_key_result.performance_objective.strategy_key_result.key_result
    const submit = (e) => {
        e.preventDefault();
        post(route('performance-kpis.submit-review', {
            performance_kpis_id: kpi.performance_kpis_id,
            department_id,
            division_id,
            plan_id,
            financial_year_id
        }));
    };

    return (
        <AppLayout>
            <Head title="Review Performance Indicator" />
            <div className="mx-auto p-4 w-full max-w-6xl">
                <h1 className="text-xl font-bold mb-4">Review Performance Indicator</h1>

                <div className="bg-white rounded-lg shadow p-6">
                    {/* Basic Info Section - Now using table-like layout */}
                    <div className="space-y-4 mb-6">
                        <div className="grid grid-cols-5 gap-4">
                            <div className="col-span-1 font-medium">Five Year Plan</div>
                            <div className="col-span-4 p-2 border rounded bg-gray-50">
                                {kpi.performance_key_result.performance_objective.five_year_plan.five_year_plan_name}
                            </div>
                        </div>

                        <div className="grid grid-cols-5 gap-4">
                            <div className="col-span-1 font-medium">Objective</div>
                            <div className="col-span-4 p-2 border rounded bg-gray-50">
                                {kpi.performance_key_result.performance_objective.strategy_key_result.key_result}
                            </div>
                        </div>

                        <div className="grid grid-cols-5 gap-4">
                            <div className="col-span-1 font-medium">Key Result</div>
                            <div className="col-span-4 p-2 border rounded bg-gray-50">
                                {kpi.performance_key_result.key_result}
                            </div>
                        </div>

                        <div className="grid grid-cols-5 gap-4">
                            <div className="col-span-1 font-medium">Key Performance Indicator</div>
                            <div className="col-span-4 p-2 border rounded bg-gray-50">
                                {kpi.key_performance_indicator}
                            </div>
                        </div>

                        <div className="grid grid-cols-5 gap-4">
                            <div className="col-span-1 font-medium">Key Performance Indicator Description</div>
                            <div className="col-span-4 p-2 border rounded bg-gray-50">
                                {kpi.kpi_description}
                            </div>
                        </div>

                        <div className="grid grid-cols-5 gap-4">
                            <div className="col-span-1 font-medium">Weightage (%)</div>
                            <div className="col-span-4 p-2 border rounded bg-gray-50">
                                {kpi.kpi_weightage}
                            </div>
                        </div>
                    </div>

                    {/* Review Details Section */}
                    <form onSubmit={submit} className="space-y-6">
                          {/* Performance Standard Section */}
                        <div className="space-y-4">
                            <h2 className="text-lg font-semibold border-b pb-2">Performance Standard</h2>
                            <div className="grid grid-cols-5 gap-4">
                                <div className="col-span-1 font-medium">Baseline</div>
                                <div className="col-span-1 p-2 border rounded bg-gray-50">
                                    {kpi.base_line_value}
                                </div>
                                <div className="col-span-1 font-medium">Target</div>
                                <div className="col-span-1 p-2 border rounded bg-gray-50">
                                    {kpi.target_value}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="font-medium">Trend Values</div>
                                <div className="grid grid-cols-5 gap-4">
                                    <div className="col-span-1 font-medium">Outstanding</div>
                                    <div className="col-span-1 p-2 border rounded bg-gray-50">
                                        {kpi.trend_value_outstanding}
                                    </div>
                                    <div className="col-span-1 font-medium">Very Good</div>
                                    <div className="col-span-1 p-2 border rounded bg-gray-50">
                                        {kpi.trend_value_very_good}
                                    </div>
                                </div>
                                <div className="grid grid-cols-5 gap-4">
                                    <div className="col-span-1 font-medium">Good</div>
                                    <div className="col-span-1 p-2 border rounded bg-gray-50">
                                        {kpi.trend_value_good}
                                    </div>
                                    <div className="col-span-1 font-medium">Fair</div>
                                    <div className="col-span-1 p-2 border rounded bg-gray-50">
                                        {kpi.trend_value_fair}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Budget Section */}
                        <div className="space-y-4">
                            <h2 className="text-lg font-semibold border-b pb-2">Budget</h2>
                            <div className="grid grid-cols-5 gap-4">
                                <div className="col-span-1 font-medium">Current</div>
                                <div className="col-span-1 p-2 border rounded bg-gray-50">
                                    {kpi.current_budget}
                                </div>
                                <div className="col-span-1 font-medium">Capital</div>
                                <div className="col-span-1 p-2 border rounded bg-gray-50">
                                    {kpi.capital_budget}
                                </div>
                            </div>
                            <div className="grid grid-cols-5 gap-4">
                                <div className="col-span-1 font-medium">Data Source</div>
                                <div className="col-span-4 p-2 border rounded bg-gray-50">
                                    {kpi.data_source}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-lg font-semibold border-b pb-2">Review Details</h2>

                            <div className="grid grid-cols-5 gap-4">
                                {/* <div className="col-span-1 font-medium">Review Status</div> */}
                                <div className="col-span-4">
                                    {/* <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className="w-full flex justify-between px-3 py-2 text-sm"
                                                disabled={processing}
                                            >
                                                {data.review_status ?
                                                    data.review_status.charAt(0).toUpperCase() + data.review_status.slice(1) :
                                                    'Select Status'}
                                                <ChevronDown className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                                            <DropdownMenuItem
                                                onSelect={() => setData('review_status', 'approved')}
                                                className="text-sm px-3 py-2"
                                            >
                                                Approve
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                onSelect={() => setData('review_status', 'rejected')}
                                                className="text-sm px-3 py-2"
                                            >
                                                Reject
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                    <InputError message={errors.review_status} /> */}
                                </div>
                            </div>

                            {/* Conditionally show Remarks or Reason based on review status */}
                            {/* {data.review_status === 'approved' && ( */}
                                <div className="grid grid-cols-5 gap-4">
                                    <div className="col-span-1 font-medium">Remarks</div>
                                    <div className="col-span-4">
                                        <textarea
                                            id="remarks"
                                            className={`
                                    flex w-full rounded-md border border-input bg-background
                                    px-3 py-2 text-sm ring-offset-background
                                    placeholder:text-muted-foreground focus-visible:outline-none
                                    focus-visible:ring-2 focus-visible:ring-ring
                                    focus-visible:ring-offset-2 disabled:cursor-not-allowed
                                    disabled:opacity-50 min-h-[80px]
                                `}
                                            value={data.remarks}
                                            onChange={(e) => setData('remarks', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.remarks} />
                                    </div>
                                </div>
                            {/* )} */}

                            {/* {data.review_status === 'rejected' && (
                                <div className="grid grid-cols-5 gap-4">
                                    <div className="col-span-1 font-medium">Reason for Rejection</div>
                                    <div className="col-span-4">
                                        <textarea
                                            id="reason"
                                            className={`
                                    flex w-full rounded-md border border-input bg-background
                                    px-3 py-2 text-sm ring-offset-background
                                    placeholder:text-muted-foreground focus-visible:outline-none
                                    focus-visible:ring-2 focus-visible:ring-ring
                                    focus-visible:ring-offset-2 disabled:cursor-not-allowed
                                    disabled:opacity-50 min-h-[80px]
                                `}
                                            value={data.reason}
                                            onChange={(e) => setData('reason', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.reason} />
                                    </div>
                                </div>
                            )} */}
                        </div>

                      

                        {/* Action Buttons */}
                        <div className="flex justify-end gap-4 pt-6">
                            <Button
                                type="button"
                                variant="outline"
                                className="px-4 py-2 text-sm"
                                onClick={() => window.history.back()}
                                disabled={processing}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                className="px-4 py-2 text-sm"
                                disabled={processing}
                            >
                                {processing ? 'Submitting...' : 'Save'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}