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

export default function PerformanceObjectiveForm({
    keyResults: initialKeyResults,
    departments,
    divisions: initialDivisions,
    fiveYearPlans,
    financialYears: initialFinancialYears,
    users,
    performanceObjective = null,
}) {
    const isEditing = !!performanceObjective;
    const [filteredKeyResults, setFilteredKeyResults] = useState(initialKeyResults);
    const [filteredFinancialYears, setFilteredFinancialYears] = useState(initialFinancialYears);
    const [filteredDivisions, setFilteredDivisions] = useState(initialDivisions);
    const [isLoading, setIsLoading] = useState({
        keyResults: false,
        financialYears: false,
        divisions: false
    });

    const { data, setData, post, put, processing, errors } = useForm({
        strategy_key_results_id: performanceObjective?.strategy_key_results_id || '',
        five_year_plan_id: performanceObjective?.five_year_plan_id || '',
        fiscal_year_id: performanceObjective?.financial_year_id || '',
        department_id: performanceObjective?.department_id || '',
        division_id: performanceObjective?.division_id || '',
        objective_description: performanceObjective?.objective_description || '',
        objective_remarks: performanceObjective?.objective_remarks || '',
        review_status: performanceObjective?.review_status || '',
    });

    useEffect(() => {
        if (data.five_year_plan_id) {
            fetchFinancialYears(data.five_year_plan_id);
            fetchKeyResults(data.five_year_plan_id);
        } else {
            setFilteredFinancialYears([]);
            setFilteredKeyResults([]);
            setData('fiscal_year_id', '');
            setData('strategy_key_results_id', '');
        }
    }, [data.five_year_plan_id]);

    useEffect(() => {
        if (data.department_id) {
            fetchDivisions(data.department_id);
        } else {
            setFilteredDivisions([]);
            setData('division_id', '');
        }
    }, [data.department_id]);

    const fetchFinancialYears = async (planId) => {
        setIsLoading(prev => ({ ...prev, financialYears: true }));
        try {
            const response = await axios.get(route('financial-years.by-plan', {
                planId: planId
            }));
            setFilteredFinancialYears(response.data.data || []);
            if (!response.data.data.some(fy =>
                fy.fiscal_year_id.toString() === data.fiscal_year_id?.toString()
            )) {
                setData('fiscal_year_id', '');
            }
        } catch (error) {
            setFilteredFinancialYears([]);
        } finally {
            setIsLoading(prev => ({ ...prev, financialYears: false }));
        }
    };

    const fetchKeyResults = async (planId) => {
        setIsLoading(prev => ({ ...prev, keyResults: true }));
        try {
            const response = await axios.get(route('key-results.by-plan', {
                planId: planId
            }));
            setFilteredKeyResults(response.data.data || []);
            if (!response.data.data.some(kr =>
                kr.id.toString() === data.strategy_key_results_id?.toString()
            )) {
                setData('strategy_key_results_id', '');
            }
        } catch (error) {
            setFilteredKeyResults([]);
        } finally {
            setIsLoading(prev => ({ ...prev, keyResults: false }));
        }
    };

    const fetchDivisions = async (departmentId) => {
        setIsLoading(prev => ({ ...prev, divisions: true }));
        try {
            const response = await axios.get(route('divisions.by-department', {
                departmentId: departmentId
            }));
            setFilteredDivisions(response.data.data || []);
            if (!response.data.data.some(div =>
                div.division_id.toString() === data.division_id?.toString()
            )) {
                setData('division_id', '');
            }
        } catch (error) {
            setFilteredDivisions([]);
        } finally {
            setIsLoading(prev => ({ ...prev, divisions: false }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (
            !data.strategy_key_results_id ||
            !data.five_year_plan_id ||
            !data.fiscal_year_id ||
            !data.objective_description ||
            !data.department_id ||
            !data.division_id
        ) {
            return;
        }
        if (isEditing) {
            put(route('performance-objectives.update', performanceObjective.performance_objective_id), data);
        } else {
            post(route('performance-objectives.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={isEditing ? 'Edit Performance Objective' : 'Create Performance Objective'} />
            <div className="flex h-full flex-col gap-4 rounded-xl p-4">
                <div className="flex justify-end">
                    <Link href={route('performance-objectives.index')} className="text-indigo-500 underline">
                        Back to Performance Objectives
                    </Link>
                </div>

                {/* FORM START */}
                <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow flex flex-col gap-6">
                    
                    {/* ROW 1: Five-Year Plan + Financial Year */}
                    <div className="flex flex-wrap gap-6">
                        {/* Five-Year Plan */}
                        <div className="flex items-center gap-2 w-full md:w-auto">
                            <Label htmlFor="five_year_plan_id" className="whitespace-nowrap">Five-Year Plan:</Label>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" disabled={processing} className="min-w-[200px] justify-between">
                                        {fiveYearPlans.find((plan) => plan.five_year_plan_id === Number(data.five_year_plan_id))?.five_year_plan_name || 'Select a plan'}
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    {fiveYearPlans.map((plan) => (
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

                        {/* Financial Year */}
                        <div className="flex items-center gap-2 w-full md:w-auto">
                            <Label htmlFor="fiscal_year_id" className="whitespace-nowrap">Financial Year:</Label>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" disabled={processing || isLoading.financialYears || !data.five_year_plan_id} className="min-w-[200px] justify-between">
                                        {isLoading.financialYears ? 'Loading...' : (
                                            (filteredFinancialYears || []).find(fy =>
                                                fy.fiscal_year_id?.toString() === data.fiscal_year_id?.toString()
                                            )?.fiscal_year || 'Select a financial year'
                                        )}
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    {(filteredFinancialYears || []).length > 0 ? (
                                        (filteredFinancialYears || []).map((fy) => (
                                            <DropdownMenuItem
                                                key={fy.fiscal_year_id}
                                                onSelect={() => setData('fiscal_year_id', fy.fiscal_year_id.toString())}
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
                    </div>

                    {/* ROW 2: Department + Division */}
                    <div className="flex flex-wrap gap-6">
                        {/* Department */}
                        <div className="flex items-center gap-2 w-full md:w-auto">
                            <Label htmlFor="department_id" className="whitespace-nowrap">Department:</Label>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" disabled={processing} className="min-w-[200px] justify-between">
                                        {departments.find((dept) => dept.department_id === Number(data.department_id))?.department_name || 'Select a department'}
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    {departments.map((dept) => (
                                        <DropdownMenuItem
                                            key={dept.department_id}
                                            onSelect={() => setData('department_id', dept.department_id)}
                                        >
                                            {dept.department_name}
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <InputError message={errors.department_id} />
                        </div>

                        {/* Division */}
                        <div className="flex items-center gap-2 w-full md:w-auto">
                            <Label htmlFor="division_id" className="whitespace-nowrap">Division:</Label>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" disabled={processing || isLoading.divisions || !data.department_id} className="min-w-[200px] justify-between">
                                        {isLoading.divisions ? 'Loading...' : (
                                            (filteredDivisions || []).find(div =>
                                                div.division_id?.toString() === data.division_id?.toString()
                                            )?.division_name || 'Select a division'
                                        )}
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    {(filteredDivisions || []).length > 0 ? (
                                        (filteredDivisions || []).map((div) => (
                                            <DropdownMenuItem
                                                key={div.division_id}
                                                onSelect={() => setData('division_id', div.division_id.toString())}
                                            >
                                                {div.division_name}
                                            </DropdownMenuItem>
                                        ))
                                    ) : (
                                        <DropdownMenuItem disabled>
                                            {isLoading.divisions ? 'Loading...' : 'No divisions found'}
                                        </DropdownMenuItem>
                                    )}
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <InputError message={errors.division_id} />
                        </div>
                    </div>

                    {/* ROW 3: Strategy Objective */}
                    <div className="flex flex-wrap gap-6">
                        <div className="flex items-center gap-2 w-full md:w-auto">
                            <Label htmlFor="strategy_key_results_id" className="whitespace-nowrap">Objective:</Label>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" disabled={processing || isLoading.keyResults || !data.five_year_plan_id} className="min-w-[300px] justify-between">
                                        {isLoading.keyResults ? 'Loading...' : (
                                            filteredKeyResults.find(kr =>
                                                kr.id.toString() === data.strategy_key_results_id?.toString()
                                            )?.key_result || 'Select an objective'
                                        )}
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    {filteredKeyResults.length > 0 ? (
                                        filteredKeyResults.map((kr) => (
                                            <DropdownMenuItem
                                                key={kr.id}
                                                onSelect={() => setData('strategy_key_results_id', kr.id.toString())}
                                            >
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
                            <InputError message={errors.strategy_key_results_id} />
                        </div>
                    </div>

                    {/* ROW 4: Objective Description */}
                    <div className="flex flex-wrap gap-6">
                        <div className="flex items-center gap-2 w-full md:w-auto">
                            <Label htmlFor="objective_description" className="whitespace-nowrap">Objective Description:</Label>
                            <Input
                                id="objective_description"
                                type="text"
                                required
                                value={data.objective_description}
                                onChange={(e) => setData('objective_description', e.target.value)}
                                placeholder="Enter objective description"
                                disabled={processing}
                                className="min-w-[300px]"
                            />
                            <InputError message={errors.objective_description} />
                        </div>
                    </div>

                    {/* ROW 5: Objective Remarks */}
                    <div className="flex flex-wrap gap-6">
                        <div className="flex items-center gap-2 w-full md:w-auto">
                            <Label htmlFor="objective_remarks" className="whitespace-nowrap">Objective Remarks:</Label>
                            <Input
                                id="objective_remarks"
                                type="text"
                                value={data.objective_remarks}
                                onChange={(e) => setData('objective_remarks', e.target.value)}
                                placeholder="Enter objective remarks (optional)"
                                disabled={processing}
                                className="min-w-[300px]"
                            />
                            <InputError message={errors.objective_remarks} />
                        </div>
                    </div>

                    {/* ROW 6: Buttons */}
                    <div className="flex gap-4 mt-4">
                        <Button
                            type="submit"
                            className="rounded-full text-xs py-1.5 h-8 w-full md:w-auto"
                            disabled={processing || 
                                !data.strategy_key_results_id || 
                                !data.five_year_plan_id || 
                                !data.fiscal_year_id || 
                                !data.objective_description ||
                                !data.department_id ||
                                !data.division_id
                            }
                        >
                            {processing
                                ? (isEditing ? 'Updating...' : 'Creating...')
                                : (isEditing ? 'Update' : 'Create')}
                        </Button>
                        <Link href={route('performance.dashboard.index')}>
                            <Button
                                type="button"
                                variant="outline"
                                className="rounded-full text-xs py-1.5 h-8 w-full md:w-auto"
                                disabled={processing}
                            >
                                Cancel
                            </Button>
                        </Link>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}