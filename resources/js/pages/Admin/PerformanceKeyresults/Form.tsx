import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from '@/components/ui/dropdown-menu';

export default function PerformanceKeyresultForm({
    performanceKeyResult,
    performanceObjective,
    fiveYearPlans,
    initialFinancialYears,
    initialKeyResults,
    initialPerformanceObjectiveId = '',
    initialPlanId = '',
    initialFiscalYearId = '',
    isEditing,
}) {
    const [filteredKeyResults, setFilteredKeyResults] = useState(initialKeyResults);
    const [filteredFinancialYears, setFilteredFinancialYears] = useState(initialFinancialYears);
    const [isLoading, setIsLoading] = useState({
        keyResults: false,
        financialYears: false,
    });

    const { data, setData, post, put, processing, errors } = useForm({
        performance_objectives_id: performanceKeyResult?.performance_objectives_id || performanceObjective?.id || initialPerformanceObjectiveId || '',
        five_year_plan_id: performanceKeyResult?.performance_objective?.five_year_plan_id || initialPlanId || '',
        fiscal_year_id: performanceKeyResult?.fiscal_year_id || initialFiscalYearId || '',
        key_result: performanceKeyResult?.key_result || performanceObjective?.key_result || '',
        key_result_description: performanceKeyResult?.key_result_description || '',
    });

    // Handle initial performance objective population when key results are loaded
    useEffect(() => {
        if (initialPerformanceObjectiveId && filteredKeyResults.length > 0) {
            const exists = filteredKeyResults.some(kr => kr.id.toString() === initialPerformanceObjectiveId.toString());
            if (exists) {
                setData('performance_objectives_id', initialPerformanceObjectiveId.toString());
            }
        }
    }, [filteredKeyResults, initialPerformanceObjectiveId]);

    // Handle initial fiscal year population when years are loaded
    useEffect(() => {
        if (initialFiscalYearId && !data.fiscal_year_id && filteredFinancialYears.length > 0) {
            const exists = filteredFinancialYears.some(fy => fy.fiscal_year_id.toString() === initialFiscalYearId.toString());
            if (exists) {
                setData('fiscal_year_id', initialFiscalYearId.toString());
            }
        }
    }, [filteredFinancialYears, initialFiscalYearId]);

    useEffect(() => {
        if (data.five_year_plan_id) {
            fetchFinancialYears(data.five_year_plan_id);
            fetchKeyResults(data.five_year_plan_id);
        } else {
            setFilteredFinancialYears([]);
            setFilteredKeyResults([]);
            setData('fiscal_year_id', '');
            setData('performance_objectives_id', '');
        }
    }, [data.five_year_plan_id]);

    useEffect(() => {
        if (isEditing && performanceKeyResult && performanceObjective) {
            setData({
                performance_objectives_id: performanceKeyResult.performance_objectives_id || performanceObjective.id,
                five_year_plan_id: performanceKeyResult.performance_objective?.five_year_plan_id,
                fiscal_year_id: performanceKeyResult.fiscal_year_id,
                key_result: performanceKeyResult.key_result || performanceObjective.key_result,
                key_result_description: performanceKeyResult.key_result_description,
            });

            if (performanceKeyResult.performance_objective?.five_year_plan_id) {
                fetchFinancialYears(performanceKeyResult.performance_objective.five_year_plan_id);
                fetchKeyResults(performanceKeyResult.performance_objective.five_year_plan_id);
            }
        }
    }, [isEditing, performanceKeyResult, performanceObjective]);

    const fetchFinancialYears = async (planId) => {
        setIsLoading(prev => ({ ...prev, financialYears: true }));
        try {
            const response = await axios.get(route('financial-years.by-plan', { planId }));
            setFilteredFinancialYears(response.data.data || []);
        } catch {
            setFilteredFinancialYears([]);
        } finally {
            setIsLoading(prev => ({ ...prev, financialYears: false }));
        }
    };

    const fetchKeyResults = async (planId) => {
        setIsLoading(prev => ({ ...prev, keyResults: true }));
        try {
            const response = await axios.get(route('performance.key-results.by-plan', { planId }));
            setFilteredKeyResults(response.data.data || []);
        } catch {
            setFilteredKeyResults([]);
        } finally {
            setIsLoading(prev => ({ ...prev, keyResults: false }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEditing && performanceKeyResult) {
            put(route('performance-keyresults.update', performanceKeyResult.performance_key_results_id));
        } else {
            post(route('performance-keyresults.store'));
        }
    };

    return (
        <AppLayout>
            <Head title={isEditing ? 'Edit Performance Key Result' : 'Create Performance Key Result'} />
            <div className="p-4 sm:p-6 md:p-10">
                <div className="flex justify-end mb-6">
                    <Link href={route('performance.dashboard.index', { tab: 'keyresults', planId: data.five_year_plan_id || undefined, fiscalYearId: data.fiscal_year_id || undefined, objectiveId: data.performance_objectives_id || undefined })} className="text-sm text-blue-600 underline hover:text-blue-800">
                        Back to Performance Dashboard
                    </Link>
                </div>
                <div className="max-w-2xl mx-auto bg-white shadow-md rounded-2xl p-6 sm:p-8 space-y-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Five Year Plan */}
                        <div className="space-y-2">
                            <Label htmlFor="five_year_plan_id">Five Year Plan</Label>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" disabled={processing} className="w-full justify-between">
                                        {fiveYearPlans.find(plan => plan.five_year_plan_id === Number(data.five_year_plan_id))?.five_year_plan_name || 'Select a plan'}
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-full">
                                    {fiveYearPlans.map(plan => (
                                        <DropdownMenuItem
                                            key={plan.five_year_plan_id}
                                            onSelect={() => setData('five_year_plan_id', plan.five_year_plan_id)}
                                        >
                                            {plan.five_year_plan_name}
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <InputError message={errors.five_year_plan_id} />
                        </div>

                        

                        {/* Performance Objective */}
                        <div className="space-y-2">
                            <Label htmlFor="performance_objectives_id">Performance Objective</Label>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="w-full justify-between" disabled={processing || isLoading.keyResults || !data.five_year_plan_id}>
                                        {isLoading.keyResults
                                            ? 'Loading...'
                                            : filteredKeyResults.find(kr => kr.id.toString() === data.performance_objectives_id?.toString())?.key_result ||
                                              (isEditing && performanceKeyResult?.performance_objectives_id
                                                  ? performanceObjective?.key_result || 'Select an objective'
                                                  : 'Select an objective')}
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-full">
                                    {filteredKeyResults.length > 0 ? (
                                        filteredKeyResults.map(kr => (
                                            <DropdownMenuItem key={kr.id} onSelect={() => setData('performance_objectives_id', kr.id.toString())}>
                                                {kr.key_result}
                                            </DropdownMenuItem>
                                        ))
                                    ) : (
                                        <DropdownMenuItem disabled>
                                            {isLoading.keyResults ? 'Loading...' : 'No objectives found'}
                                        </DropdownMenuItem>
                                    )}
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <InputError message={errors.performance_objectives_id} />
                        </div>

                        {/* Financial Year */}
                        <div className="space-y-2">
                            <Label htmlFor="fiscal_year_id">Financial Year</Label>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="w-full justify-between" disabled={processing || isLoading.financialYears || !data.five_year_plan_id}>
                                        {isLoading.financialYears
                                            ? 'Loading...'
                                            : filteredFinancialYears.find(fy => fy.fiscal_year_id?.toString() === data.fiscal_year_id?.toString())?.fiscal_year || 'Select a financial year'}
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-full">
                                    {filteredFinancialYears.length > 0 ? (
                                        filteredFinancialYears.map(fy => (
                                            <DropdownMenuItem key={fy.fiscal_year_id} onSelect={() => setData('fiscal_year_id', fy.fiscal_year_id.toString())}>
                                                {fy.fiscal_year}
                                            </DropdownMenuItem>
                                        ))
                                    ) : (
                                        <DropdownMenuItem disabled>
                                            {isLoading.financialYears ? 'Loading...' : 'No financial years found'}
                                        </DropdownMenuItem>
                                    )}
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <InputError message={errors.fiscal_year_id} />
                        </div>

                        {/* Key Result */}
                        <div className="space-y-2">
                            <Label htmlFor="key_result">Key Result</Label>
                            <Input
                                id="key_result"
                                type="text"
                                required
                                value={data.key_result}
                                onChange={(e) => setData('key_result', e.target.value)}
                                placeholder="Enter key result"
                                disabled={processing}
                            />
                            <InputError message={errors.key_result} />
                        </div>

                        {/* Key Result Description */}
                        <div className="space-y-2">
                            <Label htmlFor="key_result_description">Key Result Description</Label>
                            <Input
                                id="key_result_description"
                                type="text"
                                value={data.key_result_description}
                                onChange={(e) => setData('key_result_description', e.target.value)}
                                placeholder="Enter description (optional)"
                                disabled={processing}
                            />
                            <InputError message={errors.key_result_description} />
                        </div>

                        {/* Submit + Cancel */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button type="submit" className="w-full sm:w-1/2" disabled={processing}>
                                {processing
                                    ? isEditing
                                        ? 'Updating...'
                                        : 'Creating...'
                                    : isEditing
                                    ? 'Update Key Result'
                                    : 'Create Key Result'}
                            </Button>
                            <Link href={route('performance.dashboard.index', { tab: 'keyresults', planId: data.five_year_plan_id || undefined, fiscalYearId: data.fiscal_year_id || undefined, objectiveId: data.performance_objectives_id || undefined })} className="w-full sm:w-1/2">
                                <Button type="button" variant="outline" className="w-full" disabled={processing}>
                                    Cancel
                                </Button>
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
