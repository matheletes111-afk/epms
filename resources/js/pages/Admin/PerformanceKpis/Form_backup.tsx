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

interface PerformanceKpiFormProps {
    performanceKpi?: {
        performance_kpis_id: number;
        key_performance_indicator: string;
        kpi_description: string;
        kpi_weightage: number;
        base_line_value: string;
        target_value: string;
        trend_value_outstanding?: number;
        trend_value_very_good?: number;
        trend_value_good?: number;
        trend_value_fair?: number;
        capital_budget?: number;
        current_budget?: number;
        data_source?: string;
        performance_key_results_id: string;
        performanceKeyResult: {
            key_result: string;
            fiscal_year_id: string;
            performance_objectives_id: string;
            performanceObjective: {
                five_year_plan_id: string;
                fiveYearPlan: {
                    five_year_plan_id: string;
                    five_year_plan_name: string;
                };
            };
            financialYear: {
                fiscal_year_id: string;
                fiscal_year: string;
            };
        };
    };
    fiveYearPlans: Array<{
        five_year_plan_id: string;
        five_year_plan_name: string;
    }>;
    initialFinancialYears: Array<{
        fiscal_year_id: string;
        fiscal_year: string;
    }>;
    initialKeyResults: Array<{
        performance_key_results_id: number;
        key_result: string;
        fiscal_year_id: string;
        performance_objectives_id: string;
        performanceObjective: {
            five_year_plan_id: string;
            strategy_key_result: {
                id: string;
                key_result: string;
            };
        };
    }>;
    isEditing: boolean;
}

export default function PerformanceKpiForm({
    performanceKpi,
    fiveYearPlans,
    initialFinancialYears,
    initialKeyResults,
    isEditing,
}: PerformanceKpiFormProps) {
    const [filteredObjectives, setFilteredObjectives] = useState<Array<{
        id: string;
        key_result: string;
    }>>([]);
    const [filteredKeyResults, setFilteredKeyResults] = useState(initialKeyResults);
    const [filteredFinancialYears, setFilteredFinancialYears] = useState(initialFinancialYears);
    const [isLoading, setIsLoading] = useState({
        objectives: false,
        keyResults: false,
        financialYears: false
    });

    const { data, setData, post, put, processing, errors } = useForm({
        performance_key_results_id: performanceKpi?.performance_key_results_id || '',
        key_performance_indicator: performanceKpi?.key_performance_indicator || '',
        kpi_description: performanceKpi?.kpi_description || '',
        kpi_weightage: performanceKpi?.kpi_weightage || 0,
        base_line_value: performanceKpi?.base_line_value || '',
        target_value: performanceKpi?.target_value || '',
        trend_value_outstanding: performanceKpi?.trend_value_outstanding || 0,
        trend_value_very_good: performanceKpi?.trend_value_very_good || 0,
        trend_value_good: performanceKpi?.trend_value_good || 0,
        trend_value_fair: performanceKpi?.trend_value_fair || 0,
        capital_budget: performanceKpi?.capital_budget || 0,
        current_budget: performanceKpi?.current_budget || 0,
        data_source: performanceKpi?.data_source || '',
        fiscal_year_id: performanceKpi?.performance_key_result.performance_objective?.financial_year_id || '',
        five_year_plan_id: performanceKpi?.performance_key_result?.performance_objective?.five_year_plan_id || '',
        performance_objectives_id: performanceKpi?.performance_key_result?.performance_objective.strategy_key_results_id || '',
    });
    // performance_key_result.performance_objective.financial_year_id
    // performance_key_result.performance_objective.strategy_key_result
    // performance_key_result.performance_objectives_id
    
    console.log(performanceKpi);



    useEffect(() => {
        if (data.five_year_plan_id) {
            fetchObjectives(data.five_year_plan_id);
            fetchFinancialYears(data.five_year_plan_id);
        } else {
            setFilteredObjectives([]);
            setFilteredKeyResults([]);
            setFilteredFinancialYears([]);
            setData('performance_objectives_id', '');
            setData('performance_key_results_id', '');
            setData('fiscal_year_id', '');
        }
    }, [data.five_year_plan_id]);

    useEffect(() => {
        if (data.performance_objectives_id) {
            fetchKeyResults(data.performance_objectives_id);
        } else {
            setFilteredKeyResults([]);
            setData('performance_key_results_id', '');
        }
    }, [data.performance_objectives_id]);

    const fetchObjectives = async (planId: string) => {

        setIsLoading(prev => ({ ...prev, objectives: true }));
        try {
            const response = await axios.get(route('performance.key-results.by-plan', { planId: planId }));
            console.log(response);

            setFilteredObjectives(response.data.data || []);
        } catch (error) {
            console.error('Error fetching objectives:', error);
            setFilteredObjectives([]);
        } finally {
            setIsLoading(prev => ({ ...prev, objectives: false }));
        }
    };

    const fetchKeyResults = async (objectiveId: string) => {
        setIsLoading(prev => ({ ...prev, keyResults: true }));
        try {
            const response = await axios.get(route('performance.key-results.by-objective', { objectiveId }));
            
            setFilteredKeyResults(response.data.data || []);
        } catch (error) {
            console.error('Error fetching key results:', error);
            setFilteredKeyResults([]);
        } finally {
            setIsLoading(prev => ({ ...prev, keyResults: false }));
        }
    };

    const fetchFinancialYears = async (planId: string) => {
        setIsLoading(prev => ({ ...prev, financialYears: true }));
        try {
            const response = await axios.get(route('financial-years.by-plan', { planId }));
            setFilteredFinancialYears(response.data.data || []);
        } catch (error) {
            console.error('Error fetching financial years:', error);
            setFilteredFinancialYears([]);
        } finally {
            setIsLoading(prev => ({ ...prev, financialYears: false }));
        }
    };

    const handleKeyResultChange = (keyResultId: string) => {
        const selectedKeyResult = filteredKeyResults.find(kr =>
            kr.performance_key_results_id.toString() === keyResultId
        );

        if (selectedKeyResult) {
            setData({
                ...data,
                performance_key_results_id: keyResultId,
                // fiscal_year_id: selectedKeyResult.fiscal_year_id
            });
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEditing && performanceKpi) {
            put(route('performance-kpis.update', performanceKpi.performance_kpis_id));
        } else {
            post(route('performance-kpis.store'));
        }
    };
    return (
        <AppLayout>
            <Head title={isEditing ? 'Edit Performance KPI' : 'Create Performance KPI'} />
            <div className="flex h-full flex-col gap-4 rounded-xl p-4">
                <div className="flex justify-end">
                    <Link href={route('performance-kpis.index')} className="text-indigo-500 underline">
                        Back to Performance KPIs
                    </Link>
                </div>
                <div className="border p-4 rounded-xl">
                    <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            {/* Five Year Plan Dropdown */}
                            <div className="grid gap-2">
                                <Label htmlFor="five_year_plan_id">Five Year Plan</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing}>
                                            {fiveYearPlans.find(plan => plan.five_year_plan_id === data.five_year_plan_id)?.five_year_plan_name || 'Select a plan'}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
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

                            {/* Financial Year Dropdown */}
                            <div className="grid gap-2">
                                <Label htmlFor="fiscal_year_id">Financial Year</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing || isLoading.financialYears || !data.five_year_plan_id}>
                                            {isLoading.financialYears ? 'Loading...' : (
                                                filteredFinancialYears.find(fy => fy.fiscal_year_id === data.fiscal_year_id)?.fiscal_year || 'Select a financial year'
                                            )}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {filteredFinancialYears.length > 0 ? (
                                            filteredFinancialYears.map(fy => (
                                                <DropdownMenuItem
                                                    key={fy.fiscal_year_id}
                                                    onSelect={() => setData('fiscal_year_id', fy.fiscal_year_id)}
                                                >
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

                            <div className="grid gap-2">
                                <Label htmlFor="performance_objectives_id">Objective</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing || isLoading.objectives || !data.five_year_plan_id}>
                                            {isLoading.objectives ? 'Loading...' : (
                                                filteredObjectives.find(obj => obj.id === data.performance_objectives_id)?.key_result || 'Select an objective'
                                            )}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {filteredObjectives.length > 0 ? (
                                            filteredObjectives.map(obj => (
                                                <DropdownMenuItem
                                                    key={obj.id}
                                                    onSelect={() => setData('performance_objectives_id', obj.id)}
                                                >
                                                    {obj.key_result}
                                                </DropdownMenuItem>
                                            ))
                                        ) : (
                                            <DropdownMenuItem disabled>
                                                {isLoading.objectives ? 'Loading...' : 'No objectives found'}
                                            </DropdownMenuItem>
                                        )}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.performance_objectives_id} />
                            </div>


                            {/* Key Result Dropdown */}
                            <div className="grid gap-2">
                                <Label htmlFor="performance_key_results_id">Key Result</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing || isLoading.keyResults || !data.performance_objectives_id}>
                                            {isLoading.keyResults ? 'Loading...' : (
                                                filteredKeyResults.find(kr =>
                                                    kr.performance_key_results_id.toString() === data.performance_key_results_id
                                                )?.key_result || 'Select a key result'
                                            )}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {filteredKeyResults.length > 0 ? (
                                            filteredKeyResults.map(kr => (
                                                <DropdownMenuItem
                                                    key={kr.performance_key_results_id}
                                                    onSelect={() => handleKeyResultChange(kr.performance_key_results_id.toString())}
                                                >
                                                    {kr.key_result}
                                                </DropdownMenuItem>
                                            ))
                                        ) : (
                                            <DropdownMenuItem disabled>
                                                {isLoading.keyResults ? 'Loading...' : 'No key results found'}
                                            </DropdownMenuItem>
                                        )}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.performance_key_results_id} />
                            </div>

                            {/* Key Performance Indicator */}
                            <div className="grid gap-2">
                                <Label htmlFor="key_performance_indicator">Key Performance Indicator</Label>
                                <Input
                                    id="key_performance_indicator"
                                    type="text"
                                    required
                                    value={data.key_performance_indicator}
                                    onChange={(e) => setData('key_performance_indicator', e.target.value)}
                                    placeholder="Enter KPI"
                                    disabled={processing}
                                />
                                <InputError message={errors.key_performance_indicator} />
                            </div>

                            {/* KPI Description */}
                            <div className="grid gap-2">
                                <Label htmlFor="kpi_description">Description</Label>
                                <Input
                                    id="kpi_description"
                                    type="text"
                                    value={data.kpi_description}
                                    onChange={(e) => setData('kpi_description', e.target.value)}
                                    placeholder="Enter description"
                                    disabled={processing}
                                />
                                <InputError message={errors.kpi_description} />
                            </div>

                            {/* KPI Weightage */}
                            <div className="grid gap-2">
                                <Label htmlFor="kpi_weightage">Weightage (%)</Label>
                                <Input
                                    id="kpi_weightage"
                                    type="number"
                                    min="0"
                                    max="100"
                                    step="0.01"
                                    required
                                    value={data.kpi_weightage}
                                    onChange={(e) => setData('kpi_weightage', parseFloat(e.target.value))}
                                    placeholder="Enter weightage"
                                    disabled={processing}
                                />
                                <InputError message={errors.kpi_weightage} />
                            </div>

                            {/* Base Line Value */}
                            <div className="grid gap-2">
                                <Label htmlFor="base_line_value">Base Line Value</Label>
                                <Input
                                    id="base_line_value"
                                    type="text"
                                    required
                                    value={data.base_line_value}
                                    onChange={(e) => setData('base_line_value', e.target.value)}
                                    placeholder="Enter base line value"
                                    disabled={processing}
                                />
                                <InputError message={errors.base_line_value} />
                            </div>

                            {/* Target Value */}
                            <div className="grid gap-2">
                                <Label htmlFor="target_value">Target Value</Label>
                                <Input
                                    id="target_value"
                                    type="text"
                                    required
                                    value={data.target_value}
                                    onChange={(e) => setData('target_value', e.target.value)}
                                    placeholder="Enter target value"
                                    disabled={processing}
                                />
                                <InputError message={errors.target_value} />
                            </div>

                            {/* Trend Values */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="trend_value_outstanding">Outstanding Value</Label>
                                    <Input
                                        id="trend_value_outstanding"
                                        type="number"
                                        step="0.01"
                                        value={data.trend_value_outstanding}
                                        onChange={(e) => setData('trend_value_outstanding', parseFloat(e.target.value))}
                                        placeholder="Enter outstanding value"
                                        disabled={processing}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="trend_value_very_good">Very Good Value</Label>
                                    <Input
                                        id="trend_value_very_good"
                                        type="number"
                                        step="0.01"
                                        value={data.trend_value_very_good}
                                        onChange={(e) => setData('trend_value_very_good', parseFloat(e.target.value))}
                                        placeholder="Enter very good value"
                                        disabled={processing}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="trend_value_good">Good Value</Label>
                                    <Input
                                        id="trend_value_good"
                                        type="number"
                                        step="0.01"
                                        value={data.trend_value_good}
                                        onChange={(e) => setData('trend_value_good', parseFloat(e.target.value))}
                                        placeholder="Enter good value"
                                        disabled={processing}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="trend_value_fair">Fair Value</Label>
                                    <Input
                                        id="trend_value_fair"
                                        type="number"
                                        step="0.01"
                                        value={data.trend_value_fair}
                                        onChange={(e) => setData('trend_value_fair', parseFloat(e.target.value))}
                                        placeholder="Enter fair value"
                                        disabled={processing}
                                    />
                                </div>
                            </div>

                            {/* Budget Information */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="capital_budget">Capital Budget</Label>
                                    <Input
                                        id="capital_budget"
                                        type="number"
                                        step="0.01"
                                        value={data.capital_budget}
                                        onChange={(e) => setData('capital_budget', parseFloat(e.target.value))}
                                        placeholder="Enter capital budget"
                                        disabled={processing}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="current_budget">Current Budget</Label>
                                    <Input
                                        id="current_budget"
                                        type="number"
                                        step="0.01"
                                        value={data.current_budget}
                                        onChange={(e) => setData('current_budget', parseFloat(e.target.value))}
                                        placeholder="Enter current budget"
                                        disabled={processing}
                                    />
                                </div>
                            </div>

                            {/* Data Source */}
                            <div className="grid gap-2">
                                <Label htmlFor="data_source">Data Source</Label>
                                <Input
                                    id="data_source"
                                    type="text"
                                    value={data.data_source}
                                    onChange={(e) => setData('data_source', e.target.value)}
                                    placeholder="Enter data source"
                                    disabled={processing}
                                />
                                <InputError message={errors.data_source} />
                            </div>

                            {/* Submit Button */}
                            <div className="flex gap-4 mt-2">
                                <Button type="submit" className="w-full" disabled={processing}>
                                    {processing ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update KPI' : 'Create KPI')}
                                </Button>
                                <Link href={route('performance-kpis.index')} className="w-full">
                                    <Button type="button" variant="outline" className="w-full bg-red-500 text-white" disabled={processing}>
                                        Cancel
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}