import React, { useEffect, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, useForm, router } from '@inertiajs/react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import InputError from '@/components/input-error';

export default function UpdateForm({
    kpi,
    department_id,
    division_id,
    plan_id,
    financial_year_id
}) {
    const latestReview = kpi.reviews?.length > 0
        ? kpi.reviews.reduce((latest, review) =>
            new Date(review.updated_on) > new Date(latest.updated_on) ? review : latest
        )
        : null;

    const { data, setData, post, processing, errors } = useForm({
        achieved_value: latestReview?.details[0]?.achievement_value || kpi.achieved_value || '',
        achievement_status: latestReview?.details[0]?.achievement_status || kpi.achievement_status || '1',
        current_budget_utilized: latestReview?.details[0]?.current_budget_utilized || kpi.current_budget_utilized || '',
        capital_budget_utilized: latestReview?.details[0]?.capital_budget_utilized || kpi.capital_budget_utilized || '',
        remarks: latestReview?.details[0]?.remarks || kpi.remarks || '',
        reason: latestReview?.details[0]?.reason || '',
        performance_review_type: latestReview?.performance_review_type || kpi.performance_review_type || '',
        review_strategy_type: latestReview?.review_strategy_type || '',
        review_quarter: latestReview?.review_quarter || '',
        review_half_year: latestReview?.review_half_year || '',
        review_year: latestReview?.review_year || '',
        mov_file: null,

        // KPI fields
        key_performance_indicator: kpi.key_performance_indicator || '',
        base_line_value: kpi.base_line_value || '',
        target_value: kpi.target_value || '',
        current_budget: kpi.current_budget || '',
        capital_budget: kpi.capital_budget || '',
        data_source: kpi.data_source || '',
        trend_value_outstanding: kpi.trend_value_outstanding || '',
        trend_value_very_good: kpi.trend_value_very_good || '',
        trend_value_good: kpi.trend_value_good || '',
        trend_value_fair: kpi.trend_value_fair || '',
    });
    console.log(latestReview);
    console.log('Current form data:', {
        review_half_year: data.review_half_year,
        type: typeof data.review_half_year,
        exists: data.review_half_year !== undefined && data.review_half_year !== null
    });


    const [showReasonField, setShowReasonField] = useState(false);
    const [showUpdateFields, setShowUpdateFields] = useState(false);

    useEffect(() => {
        if (data.performance_review_type === '1') {
            setShowReasonField(true);
            setShowUpdateFields(false);
        } else if (data.performance_review_type === '3') {
            setShowReasonField(false);
            setShowUpdateFields(true);
        } else {
            setShowReasonField(false);
            setShowUpdateFields(false);
        }
    }, [data.performance_review_type]);

    const submit = (e) => {
        e.preventDefault();

        const formData = new FormData();

        // Add all fields to FormData
        Object.keys(data).forEach(key => {
            if (key !== 'mov_file' && data[key] !== null && data[key] !== undefined) {
                formData.append(key, data[key]);
            }
        });

        // Handle file upload separately
        if (data.mov_file instanceof File) {
            formData.append('mov_file', data.mov_file);
        }

        post(route('performance-kpis.review.save', {
            performance_kpis_id: kpi.performance_kpis_id,
            department_id,
            division_id,
            plan_id,
            financial_year_id
        }), {
            data: formData,
            forceFormData: true,
            preserveScroll: true,
            onError: (errors) => {
                console.error('Submission errors:', errors);
            }
        });
    };

    const handleFileChange = (e) => {
        setData('mov_file', e.target.files[0]);
    };

    const handleReviewTypeChange = (type) => {
        setData('performance_review_type', type);
    };

    const handleStrategyTypeChange = (type) => {
        setData('review_strategy_type', type);
        // Reset quarter/half/year when strategy type changes
        setData('review_quarter', '');
        setData('review_half_year', '');
        setData('review_year', '');
    };

    return (
        <AppLayout>
            <Head title="Review KPI Status" />
            <div className="mx-auto p-6 w-full max-w-6xl">
                <h1 className="text-2xl font-bold mb-6">Review KPI Details</h1>

                <div className="bg-white rounded-lg shadow p-8">
                    <form onSubmit={submit} className="space-y-8">
                        {/* KPI Information Section */}
                        <div className="space-y-6 mb-8">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <Label>Five Year Plan</Label>
                                    <div className="p-3 border rounded bg-gray-50 min-h-10">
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
                                    <Label>Key Result</Label>
                                    <div className="p-3 border rounded bg-gray-50 min-h-10">
                                        {kpi.performance_key_result.key_result}
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="key_performance_indicator">Key Performance Indicator</Label>
                                    <textarea
                                        id="key_performance_indicator"
                                        className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[80px]"
                                        value={data.key_performance_indicator}
                                        onChange={(e) => setData('key_performance_indicator', e.target.value)}
                                        disabled={data.performance_review_type !== '3'}
                                    />
                                    <InputError message={errors.key_performance_indicator} />
                                </div>
                            </div>
                        </div>

                        {/* Only show these sections for "Update" type (3) */}
                        {showUpdateFields && (
                            <>
                                {/* Trend Values Section */}
                                <div className="space-y-2">
                                    <h2 className="text-xl font-semibold">Trend Values</h2>
                                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                        {[
                                            { id: 'trend_value_outstanding', label: 'Outstanding', value: data.trend_value_outstanding },
                                            { id: 'trend_value_very_good', label: 'Very Good', value: data.trend_value_very_good },
                                            { id: 'trend_value_good', label: 'Good', value: data.trend_value_good },
                                            { id: 'trend_value_fair', label: 'Fair', value: data.trend_value_fair }
                                        ].map((item) => (
                                            <div key={item.id} className="space-y-2">
                                                <Label htmlFor={item.id}>{item.label}</Label>
                                                <input
                                                    id={item.id}
                                                    type="text"
                                                    className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                    value={item.value}
                                                    onChange={(e) => setData(item.id, e.target.value)}
                                                />
                                                <InputError message={errors[item.id]} />
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Budget Section */}
                                <div className="space-y-6 mt-6">
                                    <h2 className="text-xl font-semibold">Budget</h2>
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="current_budget">Current Budget</Label>
                                            <input
                                                id="current_budget"
                                                type="number"
                                                step="0.01"
                                                className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                value={data.current_budget}
                                                onChange={(e) => setData('current_budget', e.target.value)}
                                            />
                                            <InputError message={errors.current_budget} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="capital_budget">Capital Budget</Label>
                                            <input
                                                id="capital_budget"
                                                type="number"
                                                step="0.01"
                                                className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                value={data.capital_budget}
                                                onChange={(e) => setData('capital_budget', e.target.value)}
                                            />
                                            <InputError message={errors.capital_budget} />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="data_source">Data Source</Label>
                                        <input
                                            id="data_source"
                                            type="text"
                                            className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                            value={data.data_source}
                                            onChange={(e) => setData('data_source', e.target.value)}
                                        />
                                        <InputError message={errors.data_source} />
                                    </div>
                                </div>

                                {/* Performance Standard Section */}
                                <div className="space-y-6">
                                    <h2 className="text-xl font-semibold">Performance Standard</h2>
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="base_line_value">Baseline</Label>
                                            <input
                                                id="base_line_value"
                                                type="text"
                                                className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                value={data.base_line_value}
                                                onChange={(e) => setData('base_line_value', e.target.value)}
                                            />
                                            <InputError message={errors.base_line_value} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="target_value">Target</Label>
                                            <input
                                                id="target_value"
                                                type="text"
                                                className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                value={data.target_value}
                                                onChange={(e) => setData('target_value', e.target.value)}
                                            />
                                            <InputError message={errors.target_value} />
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Review Details Section */}
                        <div className="space-y-6">
                            <h2 className="text-xl font-semibold">Performance Review Details</h2>

                            {/* Review Strategy Type */}
                            <div className="space-y-2">
                                <Label>Review Strategy Type</Label>
                                {/* <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className="w-full flex justify-between px-4 py-3 text-base"
                                            disabled={processing}
                                        >
                                            {data.review_strategy_type === '1' ? 'Quarterly' :
                                                data.review_strategy_type === '2' ? 'Half Yearly' :
                                                    data.review_strategy_type === '3' ? 'Yearly' :
                                                        'Select Review Strategy'}
                                            <ChevronDown className="h-5 w-5" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-full">
                                        <DropdownMenuItem onSelect={() => handleStrategyTypeChange('1')}>
                                            Quarterly/{data.review_quarter}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => handleStrategyTypeChange('2')}>
                                            Half Yearly
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => handleStrategyTypeChange('3')}>
                                            Yearly
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu> */}
                                <select
                                    className="w-full px-4 py-3 text-base"
                                    value={
                                        data.review_strategy_type ||
                                        (data.review_quarter ? "1" :
                                            data.review_half_year ? "2" :
                                                data.review_year ? "3" : "")
                                    }
                                    onChange={(e) => handleStrategyTypeChange(e.target.value)}
                                    disabled={processing}
                                >
                                    <option value="" disabled>
                                        Select Review Strategy
                                    </option>

                                    {/* Quarterly */}
                                    <option value="1">
                                        Quarterly
                                    </option>

                                    {/* Half Yearly */}
                                    <option value="2">
                                        Half Yearly
                                    </option>

                                    {/* Yearly */}
                                    <option value="3">
                                        Yearly
                                    </option>
                                </select>


                                <InputError message={errors.review_strategy_type} />
                            </div>

                            {/* Quarter Selection */}
                            {/* Quarter Selection */}
                            {(data.review_strategy_type === '1' || data.review_quarter) && (
                                <div className="space-y-2">
                                    <Label>Quarter</Label>
                                    {/* <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className="w-full flex justify-between px-4 py-3 text-base"
                                                disabled={processing}
                                            >
                                                {data.review_quarter === '1' ? 'First Quarter (Q1)' :
                                                    data.review_quarter === '2' ? 'Second Quarter (Q2)' :
                                                        data.review_quarter === '3' ? 'Third Quarter (Q3)' :
                                                            data.review_quarter === '4' ? 'Fourth Quarter (Q4)' :
                                                                'Select Quarter'}
                                                <ChevronDown className="h-5 w-5" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent className="w-full">
                                            <DropdownMenuItem onSelect={() => setData('review_quarter', '1')}>
                                                First Quarter (Q1)
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => setData('review_quarter', '2')}>
                                                Second Quarter (Q2)
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => setData('review_quarter', '3')}>
                                                Third Quarter (Q3)
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => setData('review_quarter', '4')}>
                                                Fourth Quarter (Q4)
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu> */}


                                    <select
                                        className="w-full px-4 py-3 text-base"
                                        value={data.review_quarter ? data.review_quarter : ""}
                                        onChange={(e) => setData('review_quarter', e.target.value)}
                                        disabled={processing}
                                    >
                                        <option value="" disabled>
                                            Select Quarter
                                        </option>
                                        <option value="1">First Quarter (Q1)</option>
                                        <option value="2">Second Quarter (Q2)</option>
                                        <option value="3">Third Quarter (Q3)</option>
                                        <option value="4">Fourth Quarter (Q4)</option>
                                    </select>
                                    <InputError message={errors.review_quarter} />
                                </div>
                            )}









                            {/* Half Year Selection */}
                            {(data.review_strategy_type === '2' || data.review_half_year) && (
                                <div className="space-y-2">
                                    <Label>Half Year</Label>
                                    {/* <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className="w-full flex justify-between px-4 py-3 text-base"
                                                disabled={processing}
                                            >
                                                {data.review_half_year === '1' ? 'First Half (H1)' :
                                                    data.review_half_year === '2' ? 'Second Half (H2)' :
                                                        'Select Half Year'}
                                                <ChevronDown className="h-5 w-5" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent className="w-full">
                                            {[
                                                { value: '1', label: 'First Half (H1)' },
                                                { value: '2', label: 'Second Half (H2)' }
                                            ].map((item) => (
                                                <DropdownMenuItem
                                                    key={item.value}
                                                    onSelect={() => {
                                                        console.log('Setting half year to:', item.value);
                                                        setData('review_half_year', item.value);
                                                    }}
                                                    className={data.review_half_year === item.value ? 'bg-accent' : ''}
                                                >
                                                    {item.label}
                                                </DropdownMenuItem>
                                            ))}
                                        </DropdownMenuContent>
                                    </DropdownMenu> */}

                                    <select
                                        className="w-full px-4 py-3 text-base"
                                        value={data.review_half_year ? data.review_half_year : ""}
                                        onChange={(e) => setData('review_half_year', e.target.value)}
                                        disabled={processing}
                                    >
                                        <option value="" disabled>
                                            Select Half
                                        </option>
                                        <option value="1">First Half (Q1)</option>
                                        <option value="2">Second Half (Q2)</option>
                                    </select>
                                    <div className="text-sm text-muted-foreground">
                                        Current value: {data.review_half_year || 'Not selected'}
                                    </div>
                                    <InputError message={errors.review_half_year} />
                                </div>
                            )}






                            {/* Year Selection */}
                            {/* {data.review_strategy_type === '3' && (
                                <div className="space-y-2">
                                    <Label>Year</Label>
                                    <input
                                        type="text"
                                        className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        value={data.review_year}
                                        onChange={(e) => setData('review_year', e.target.value)}
                                        placeholder="Enter year (e.g. 2023)"
                                    />
                                    <InputError message={errors.review_year} />
                                </div>
                            )} */}








                            {/* Performance Review Type */}
                            <div className="space-y-2">
                                <Label>Performance Review Type</Label>
                                {/* <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className="w-full flex justify-between px-4 py-3 text-base"
                                            disabled={processing}
                                        >
                                            {data.performance_review_type === '1' ? 'Remove' :
                                                data.performance_review_type === '2' ? 'Revise' :
                                                    data.performance_review_type === '3' ? 'Update' :
                                                        'Select Review Type'}
                                            <ChevronDown className="h-5 w-5" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-full">
                                        <DropdownMenuItem onSelect={() => handleReviewTypeChange('1')}>
                                            Remove
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => handleReviewTypeChange('2')}>
                                            Revise
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => handleReviewTypeChange('3')}>
                                            Update
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu> */}

                                <select
                                    className="w-full px-4 py-3 text-base border rounded-md"
                                    value={data.performance_review_type || ''}
                                    onChange={(e) => handleReviewTypeChange(e.target.value)}
                                    disabled={processing}
                                >
                                    <option value="" disabled>
                                        Select Review Type
                                    </option>
                                    <option value="1">Remove</option>
                                    <option value="2">Revise</option>
                                    <option value="3">Update</option>
                                </select>
                                <InputError message={errors.performance_review_type} />
                            </div>

                            {/* Reason for Removal (only shown for Remove type) */}
                            {showReasonField && (
                                <div className="space-y-2">
                                    <Label htmlFor="reason">Reason for Removal</Label>
                                    <textarea
                                        id="reason"
                                        className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[120px]"
                                        value={data.reason}
                                        onChange={(e) => setData('reason', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.reason} />
                                </div>
                            )}

                            {/* Performance Data (shown for Revise and Update types) */}
                            {!showReasonField && (
                                <>
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="achieved_value">Achieved Value</Label>
                                            <input
                                                id="achieved_value"
                                                type="text"
                                                className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                value={data.achieved_value}
                                                onChange={(e) => setData('achieved_value', e.target.value)}
                                                required={data.performance_review_type !== '1'}
                                            />
                                            <InputError message={errors.achieved_value} />
                                        </div>

                                        <div className="space-y-2">
                                            <Label>Achievement Status</Label>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button
                                                        variant="outline"
                                                        className="w-full flex justify-between px-4 py-3 text-base"
                                                        disabled={processing}
                                                    >
                                                        {data.achievement_status === '1' ? 'Achieved' :
                                                            data.achievement_status === '2' ? 'On Track' :
                                                                'At Risk'}
                                                        <ChevronDown className="h-5 w-5" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent className="w-full">
                                                    <DropdownMenuItem onSelect={() => setData('achievement_status', '1')}>
                                                        Achieved
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem onSelect={() => setData('achievement_status', '2')}>
                                                        On Track
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem onSelect={() => setData('achievement_status', '3')}>
                                                        At Risk
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                            <InputError message={errors.achievement_status} />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="current_budget_utilized">Current Budget Utilized</Label>
                                            <input
                                                id="current_budget_utilized"
                                                type="number"
                                                step="0.01"
                                                className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                value={data.current_budget_utilized}
                                                onChange={(e) => setData('current_budget_utilized', e.target.value)}
                                            />
                                            <InputError message={errors.current_budget_utilized} />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="capital_budget_utilized">Capital Budget Utilized</Label>
                                            <input
                                                id="capital_budget_utilized"
                                                type="number"
                                                step="0.01"
                                                className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                value={data.capital_budget_utilized}
                                                onChange={(e) => setData('capital_budget_utilized', e.target.value)}
                                            />
                                            <InputError message={errors.capital_budget_utilized} />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label>MOV File Attachment</Label>
                                        <div className="flex items-center gap-4">
                                            <input
                                                type="file"
                                                onChange={handleFileChange}
                                                className="block w-full text-sm text-gray-500
                                                    file:mr-4 file:py-2 file:px-4
                                                    file:rounded-md file:border-0
                                                    file:text-sm file:font-semibold
                                                    file:bg-blue-50 file:text-blue-700
                                                    hover:file:bg-blue-100"
                                                accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.png"
                                            />
                                            {kpi.mov_file_path && (
                                                <a
                                                    href={route('performance-kpis.download-mov', kpi.performance_kpis_id)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    View Current File
                                                </a>
                                            )}
                                        </div>
                                        <InputError message={errors.mov_file} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="remarks">Remarks</Label>
                                        <textarea
                                            id="remarks"
                                            className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[120px]"
                                            value={data.remarks}
                                            onChange={(e) => setData('remarks', e.target.value)}
                                        />
                                        <InputError message={errors.remarks} />
                                    </div>
                                </>
                            )}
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
                                {processing ? 'Saving...' : 'Save'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}