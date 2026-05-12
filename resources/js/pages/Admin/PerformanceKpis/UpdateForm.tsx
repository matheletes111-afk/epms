import React from 'react';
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
    const { data, setData, post, processing, errors } = useForm({
        achieved_value: kpi.achieved_value || '',
        achievement_status: kpi.achievement_status || '1',
        current_budget_utilized: kpi.current_budget_utilized || '',
        capital_budget_utilized: kpi.capital_budget_utilized || '',
        mov_file: null,
        remarks: kpi.remarks || ''
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('performance-kpis.update.save', {
            performance_kpis_id: kpi.performance_kpis_id,
            department_id,
            division_id,
            plan_id,
            financial_year_id
        }), {
            forceFormData: true
        });
    };

    const handleFileChange = (e) => {
        setData('mov_file', e.target.files[0]);
    };
    console.log('kpi', kpi);
    

    return (
        <AppLayout>
            <Head title="Update KPI Status" />
            <div className="mx-auto p-6 w-full max-w-6xl">
                <h1 className="text-2xl font-bold mb-6">Update Status</h1>

                <div className="bg-white rounded-lg shadow p-8">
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
                                <Label>Key Performance Indicator</Label>
                                <div className="p-3 border rounded bg-gray-50 min-h-10">
                                    {kpi.key_performance_indicator}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Update Form Section */}
                    <form onSubmit={submit} className="space-y-8">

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
                                <h3 className="font-medium text-lg">Trend Values</h3>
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
                                <div className="space-y-2">
                                    <Label>Current</Label>
                                    <div className="p-3 border rounded bg-gray-50 min-h-10">
                                        {kpi.current_budget}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label>Capital</Label>
                                    <div className="p-3 border rounded bg-gray-50 min-h-10">
                                        {kpi.capital_budget}
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Data Source</Label>
                                <div className="p-3 border rounded bg-gray-50 min-h-10">
                                    {kpi.data_source}
                                </div>
                            </div>
                        </div>

                        
                        <div className="space-y-6">
                            <h2 className="text-xl font-semibold">Status Update</h2>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="achieved_value">Achieved Value</Label>
                                    <input
                                        id="achieved_value"
                                        type="text"
                                        className="flex w-full rounded-md border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        value={data.achieved_value}
                                        onChange={(e) => setData('achieved_value', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.achieved_value} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="achievement_status">Achievement Status</Label>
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
                                        <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                                            <DropdownMenuItem
                                                onSelect={() => setData('achievement_status', '1')}
                                                className="text-base px-4 py-2"
                                            >
                                                Achieved
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                onSelect={() => setData('achievement_status', '2')}
                                                className="text-base px-4 py-2"
                                            >
                                                On Track
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                onSelect={() => setData('achievement_status', '3')}
                                                className="text-base px-4 py-2"
                                            >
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
                                    />
                                    {kpi.mov_file_path && (
                                        <a 
                                            href={route('performance-kpis.download-mov', kpi.performance_kpis_id)}
                                            target="_blank"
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