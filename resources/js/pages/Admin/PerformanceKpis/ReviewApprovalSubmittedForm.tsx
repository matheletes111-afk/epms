import React, { useState, useMemo, useEffect } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import InputError from '@/components/input-error';

export default function ReviewApprovalSubmittedForm({
    kpi,
    department_id,
    division_id,
    plan_id,
    financial_year_id,
    performanceReviewType
}) {
    // Use a single form state with all fields
    const { data, setData, post, processing, errors } = useForm({
        // Required identifiers
        performance_kpis_id: kpi.performance_kpis_id,
        department_id: department_id,
        division_id: division_id,
        plan_id: plan_id,
        financial_year_id: financial_year_id,
        
        // Review fields
        review_status: kpi.review_status || '',
        reason: kpi.reason || '',
        remarks: kpi.remarks || '',
        
        // Performance review fields
        achieved_value: kpi.updates[0]?.achieved_value || '',
        achievement_status: kpi.updates[0]?.achievement_status || '1',
        capital_budget_utilized: kpi.updates[0]?.capital_budget_utilized || '',
        current_budget_utilized: kpi.updates[0]?.current_budget_utilized || '',
        
        // Calibration fields
        calibrated_value: '',
        justification: '',
        
        // Approval fields
        approval_decision: '1',
        approval_remarks: '',
        
        // Review type
        performance_review_type: performanceReviewType
    });

    console.log('kpi', kpi);

    const submit = (e) => {
        e.preventDefault();
        
        // Post all form data (no URL parameters needed)
        post(route('performance-kpis.approval.submit-review'), {
            onSuccess: () => {
                console.log('Form submitted successfully');
            },
            onError: (errors) => {
                console.log('Form errors:', errors);
            }
        });
    };

    const handleInputChange = (field, value) => {
        console.log(field, value);
        setData(field, value);
    };

    // Remove the separate formData state and useEffect

    return (
        <AppLayout>
            <Head title="Review Performance Indicator" />
            <div className="mx-auto p-6 w-full max-w-6xl">
                <h1 className="text-2xl font-bold mb-6">Review Approval Form</h1>

                <div className="bg-white rounded-lg shadow p-8">
                    {/* Basic Info Section */}
                    <div className="space-y-6 mb-8">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6"> {/* Changed to 3 columns on large screens */}
                            <div className="space-y-2">
                                <Label>Five Year Plan</Label>
                                <div className="p-3 border rounded bg-gray-50 min-h-10"> {/* Increased padding */}
                                    {kpi.performance_key_result.performance_objective.five_year_plan.five_year_plan_name}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Objective</Label>
                                <div className="p-3 border rounded bg-gray-50 min-h-10">
                                    {kpi.performance_key_result.performance_objective.strategy_key_result.key_result}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Weightage (%)</Label>
                                <div className="p-3 border rounded bg-gray-50 min-h-10">
                                    {kpi.kpi_weightage}
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-6">
                            <div className="space-y-2">
                                <Label>Key Result</Label>
                                <div className="p-3 border rounded bg-gray-50 min-h-10">
                                    {kpi.performance_key_result.key_result}
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-6">
                            <div className="space-y-2">
                                <Label>Key Performance Indicator</Label>
                                <div className="p-3 border rounded bg-gray-50 min-h-10">
                                    {kpi.key_performance_indicator}
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-6">
                            <div className="space-y-2">
                                <Label>Key Performance Indicator Description</Label>
                                <div className="p-3 border rounded bg-gray-50 min-h-10">
                                    {kpi.kpi_description}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Review Details Section */}
                    <form onSubmit={submit} className="space-y-8">
                        {/* Review Status Section */}
                        <div className="space-y-6">
                            <h2 className="text-xl font-semibold">Review Details</h2>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="review_status">Review Status</Label>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className="w-full flex justify-between px-4 py-3 text-base"
                                                disabled={processing}
                                            >
                                                {data.review_status ?
                                                    data.review_status.charAt(0).toUpperCase() + data.review_status.slice(1) :
                                                    'Select Status'}
                                                <ChevronDown className="h-5 w-5" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                                            <DropdownMenuItem
                                                onSelect={() => setData('review_status', 'approved')}
                                                className="text-base px-4 py-2"
                                            >
                                                Approve
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                onSelect={() => setData('review_status', 'rejected')}
                                                className="text-base px-4 py-2"
                                            >
                                                Reject
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                    <InputError message={errors.review_status} />
                                </div>
                            </div>

                            {/* Conditional remarks/reason */}
                            {data.review_status === 'approved' && (
                                <div className="space-y-2">
                                    <Label htmlFor="approval_remarks">Remarks</Label>
                                    <textarea
                                        id="approval_remarks"
                                        className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[120px]"
                                        value={data.approval_remarks}
                                        onChange={(e) => setData('approval_remarks', e.target.value)}
                                    />
                                    <InputError message={errors.approval_remarks} />
                                </div>
                            )}

                            {data.review_status === 'rejected' && (
                                <div className="space-y-2">
                                    <Label htmlFor="reason">Reason for Rejection</Label>
                                    <textarea
                                        id="reason"
                                        className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[120px]"
                                        value={data.reason}
                                        onChange={(e) => setData('reason', e.target.value)}
                                    />
                                    <InputError message={errors.reason} />
                                </div>
                            )}
                        </div>

                        {/* Performance Standard Section */}
                        <div className="space-y-6">
                            <h2 className="text-xl font-semibold">Performance Standard</h2>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label>Baseline</Label>
                                    <div className="p-3 border rounded bg-gray-50 min-h-10">
                                        {kpi.base_line_value}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label>Target</Label>
                                    <div className="p-3 border rounded bg-gray-50 min-h-10">
                                        {kpi.target_value}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h3 className="font-medium text-lg">Trend Values</h3> {/* Larger subheading */}
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                    {[
                                        { label: 'Outstanding', value: kpi.trend_value_outstanding },
                                        { label: 'Very Good', value: kpi.trend_value_very_good },
                                        { label: 'Good', value: kpi.trend_value_good },
                                        { label: 'Fair', value: kpi.trend_value_fair }
                                    ].map((item) => (
                                        <div key={item.label} className="space-y-2">
                                            <Label>{item.label}</Label>
                                            <div className="p-3 border rounded bg-gray-50 min-h-10">
                                                {item.value}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Budget Section */}
                        <div className="space-y-6">
                            <h2 className="text-xl font-semibold">Budget</h2>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {[
                                    // { label: 'Current Budget Code', value: '✔' },
                                    { label: 'Current', value: kpi.current_budget },
                                    // { label: 'Capital Budget Code', value: '✔' },
                                    { label: 'Capital', value: kpi.capital_budget }
                                ].map((item) => (
                                    <div key={item.label} className="space-y-2">
                                        <Label>{item.label}</Label>
                                        <div className="p-3 border rounded bg-gray-50 min-h-10">
                                            {item.value}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="space-y-2">
                                <Label>Data Source</Label>
                                <div className="p-3 border rounded bg-gray-50 min-h-10">
                                    {kpi.data_source}
                                </div>
                            </div>
                        </div>











                        <div className="space-y-8">
                            <div className="space-y-6">
                                <h2 className="text-xl font-semibold">Performance Review Details</h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* Review Type */}
                                    <div className="space-y-2">
                                        <Label htmlFor="performance_review_type">Review Type</Label>
                                        <input
                                            type="text"
                                            id="performance_review_type"
                                            className="w-full p-3 border rounded bg-gray-50"
                                            disabled={true}
                                            value={performanceReviewType == "1" ? "Quarterly" : performanceReviewType == "2" ? "Half Yearly" : "Yearly"}
                                        />
                                    </div>

                                    {/* Achieved Value */}
                                    <div className="space-y-2">
                                        <Label htmlFor="achieved_value">Achieved Value</Label>
                                        <input
                                            type="text"
                                            id="achieved_value"
                                            className="w-full p-3 border rounded bg-gray-50"
                                            value={data.achieved_value}
                                            onChange={(e) => setData('achieved_value', e.target.value)}
                                        />
                                        <InputError message={errors.achieved_value} />
                                    </div>

                                    {/* Achievement Status */}
                                    <div className="space-y-2">
                                        <Label htmlFor="achievement_status">Achievement Status</Label>
                                        <select
                                            id="achievement_status"
                                            className="w-full p-3 border rounded bg-gray-50"
                                            value={data.achievement_status}
                                            onChange={(e) => setData('achievement_status', e.target.value)}
                                        >
                                            <option value="1">Achieved</option>
                                            <option value="2">On track</option>
                                            <option value="3">At risk</option>
                                        </select>
                                        <InputError message={errors.achievement_status} />
                                    </div>

                                    {/* Capital Budget Utilized */}
                                    <div className="space-y-2">
                                        <Label htmlFor="capital_budget_utilized">Capital Budget Utilized</Label>
                                        <input
                                            type="number"
                                            id="capital_budget_utilized"
                                            className="w-full p-3 border rounded bg-gray-50"
                                            value={data.capital_budget_utilized}
                                            onChange={(e) => setData('capital_budget_utilized', e.target.value)}
                                        />
                                        <InputError message={errors.capital_budget_utilized} />
                                    </div>

                                    {/* Current Budget Utilized */}
                                    <div className="space-y-2">
                                        <Label htmlFor="current_budget_utilized">Current Budget Utilized</Label>
                                        <input
                                            type="number"
                                            id="current_budget_utilized"
                                            className="w-full p-3 border rounded bg-gray-50"
                                            value={data.current_budget_utilized}
                                            onChange={(e) => setData('current_budget_utilized', e.target.value)}
                                        />
                                        <InputError message={errors.current_budget_utilized} />
                                    </div>
                                </div>

                                {/* Remarks */}
                                <div className="space-y-2">
                                    <Label htmlFor="remarks">Remarks</Label>
                                    <textarea
                                        id="remarks"
                                        className="w-full p-3 border rounded bg-gray-50 min-h-20"
                                        value={data.remarks}
                                        onChange={(e) => setData('remarks', e.target.value)}
                                    />
                                    <InputError message={errors.remarks} />
                                </div>
                            </div>

                            {/* Performance Calibration */}
                            <div className="space-y-6 pt-6 border-t">
                                <h2 className="text-xl font-semibold">Performance Calibration</h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* Calibrated Value */}
                                    <div className="space-y-2">
                                        <Label htmlFor="calibrated_value">Calibrated Value</Label>
                                        <input
                                            type="text"
                                            id="calibrated_value"
                                            className="w-full p-3 border rounded bg-gray-50"
                                            value={data.calibrated_value}
                                            onChange={(e) => setData('calibrated_value', e.target.value)}
                                        />
                                        <InputError message={errors.calibrated_value} />
                                    </div>

                                    {/* Justification */}
                                    <div className="space-y-2 md:col-span-2">
                                        <Label htmlFor="justification">Justification</Label>
                                        <textarea
                                            id="justification"
                                            className="w-full p-3 border rounded bg-gray-50 min-h-20"
                                            value={data.justification}
                                            onChange={(e) => setData('justification', e.target.value)}
                                        />
                                        <InputError message={errors.justification} />
                                    </div>
                                </div>
                            </div>

                            {/* Performance Review Approval Details */}
                            <div className="space-y-6 pt-6 border-t">
                                <h2 className="text-xl font-semibold">Performance Review Approval Details</h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* Approval Decision */}
                                    <div className="space-y-2">
                                        <Label htmlFor="approval_decision">Approval Decision</Label>
                                        <select
                                            id="approval_decision"
                                            className="w-full p-3 border rounded bg-gray-50"
                                            value={data.approval_decision}
                                            onChange={(e) => setData('approval_decision', e.target.value)}
                                        >
                                            <option value="1">Approve</option>
                                            <option value="2">Reject</option>
                                        </select>
                                        <InputError message={errors.approval_decision} />
                                    </div>

                                    {/* Approval Remarks */}
                                    <div className="space-y-2 md:col-span-2">
                                        <Label htmlFor="approval_remarks">Remarks</Label>
                                        <textarea
                                            id="approval_remarks"
                                            className="w-full p-3 border rounded bg-gray-50 min-h-20"
                                            value={data.approval_remarks}
                                            onChange={(e) => setData('approval_remarks', e.target.value)}
                                        />
                                        <InputError message={errors.approval_remarks} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-center gap-6 pt-8">
                            <Button
                                type="button"
                                variant="outline"
                                className="px-8 py-3 text-base"
                                onClick={() => window.history.back()}
                                disabled={processing}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                className="px-8 py-3 text-base"
                                disabled={processing}
                            >
                                {processing ? 'Submitting...' : 'Submit Review'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}