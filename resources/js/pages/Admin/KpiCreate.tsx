import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm, Link } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create KPIs',
        href: '/kpis/create',
    },
];

interface KpiCreateProps {
    fiveyearPlans: Array<{ id: number; five_year_plan_name: string }>;
    initialObjectives: Array<{ id: number; objective: string }>;
    initialKeyResults: Array<{ id: number; name: string }>;
    financialYears: Array<{ id: number; fiscal_year: string }>;
    initialPlanId?: string | number;
    initialObjectiveId?: string | number;
    initialKeyResultId?: string | number;
    kpi?: any;
}

export default function KpiCreate({ 
    fiveyearPlans, 
    initialObjectives, 
    initialKeyResults, 
    financialYears, 
    initialPlanId = '',
    initialObjectiveId = '',
    initialKeyResultId = '',
    kpi = null 
}: KpiCreateProps) {
    const [filteredObjectives, setFilteredObjectives] = useState(initialObjectives);
    const [filteredKeyResults, setFilteredKeyResults] = useState(initialKeyResults);
    const [isLoadingObjectives, setIsLoadingObjectives] = useState(false);
    const [isLoadingKeyResults, setIsLoadingKeyResults] = useState(false);

    const { data, setData, post, put, processing, errors } = useForm({
        five_year_plan: kpi?.five_year_plan || initialPlanId?.toString() || '',
        objective_id: kpi?.objective_id || initialObjectiveId?.toString() || '',
        keyresult_id: kpi?.keyresult_id || initialKeyResultId?.toString() || '',
        kpi: kpi?.kpi || '',
        kpi_desc: kpi?.kpi_desc || '',
        weightage: kpi?.weightage || '',
        baseline: kpi?.baseline || '',
        baseline_year_id: kpi?.baseline_year_id || '',
        target: kpi?.target || '',
        target_year_id: kpi?.target_year_id || '',
        data_source: kpi?.data_source || '',
        measurement_unit: kpi?.measurement_unit || '',
    });

    // Handle initial objective population when data is loaded
    useEffect(() => {
        if (initialObjectiveId && !data.objective_id && filteredObjectives.length > 0) {
             const exists = filteredObjectives.some(obj => obj.id.toString() === initialObjectiveId.toString());
             if (exists) {
                 setData('objective_id', initialObjectiveId.toString());
             }
        }
    }, [filteredObjectives, initialObjectiveId]);

    // Handle initial key result population when data is loaded
    useEffect(() => {
        if (initialKeyResultId && !data.keyresult_id && filteredKeyResults.length > 0) {
             const exists = filteredKeyResults.some(kr => kr.id.toString() === initialKeyResultId.toString());
             if (exists) {
                 setData('keyresult_id', initialKeyResultId.toString());
             }
        }
    }, [filteredKeyResults, initialKeyResultId]);

    // Fetch objectives when five year plan changes
    useEffect(() => {
        if (data.five_year_plan) {
            fetchObjectives(data.five_year_plan);
        } else {
            setFilteredObjectives([]);
            setData('objective_id', '');
        }
    }, [data.five_year_plan]);

    // Fetch key results when objective changes
    useEffect(() => {
        if (data.objective_id) {
            fetchKeyResults(data.objective_id);
        } else {
            setFilteredKeyResults([]);
            setData('keyresult_id', '');
        }
    }, [data.objective_id]);

    const fetchObjectives = async (planId: string) => {
        setIsLoadingObjectives(true);
        try {
            const response = await axios.get(route('objectives.by-plan', {
                five_year_plan_id: planId
            }));
            const objectivesData = response.data.data || [];
            setFilteredObjectives(objectivesData);
            if (!objectivesData.some((obj: any) => obj.id?.toString() === data.objective_id?.toString())) {
                setData('objective_id', '');
                setData('keyresult_id', '');
            }
        } catch {
            setFilteredObjectives([]);
            setData('objective_id', '');
        } finally {
            setIsLoadingObjectives(false);
        }
    };

    const fetchKeyResults = async (objectiveId: string) => {
        setIsLoadingKeyResults(true);
        try {
            const response = await axios.get(`/keyresults-list/${objectiveId}`);
            setFilteredKeyResults(response.data);
            if (!response.data.some((kr: any) => kr.id === data.keyresult_id)) {
                setData('keyresult_id', '');
            }
        } catch {
            setFilteredKeyResults([]);
        } finally {
            setIsLoadingKeyResults(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (kpi?.id) {
            put(route('kpis.update', kpi.id));
        } else {
            post(route('kpis.store'));
        }
    };

    return (
        <AppLayout>
            <Head title={kpi ? "Edit KPI" : "Create KPI"} />
            <div className="flex h-full flex-col gap-4 rounded-xl p-4">
               
                <div className="p-4 rounded-xl flex justify-center">
                    <form className="flex flex-col gap-6 w-full max-w-md" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            {/* Five Year Plan Dropdown */}
                            <div className="grid gap-2">
                                <Label htmlFor="five_year_plan">Five Year Plan</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing}>
                                            {fiveyearPlans.find(plan => plan.id.toString() === data.five_year_plan?.toString())?.five_year_plan_name || 'Select a plan'}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {fiveyearPlans.map(plan => (
                                            <DropdownMenuItem
                                                key={plan.id}
                                                onSelect={() => setData('five_year_plan', plan.id.toString())}
                                            >
                                                {plan.five_year_plan_name}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.five_year_plan} />
                            </div>

                            {/* Objective Dropdown */}
                            <div className="grid gap-2">
                                <Label htmlFor="objective_id">Objective</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="outline"
                                            disabled={processing || isLoadingObjectives || !data.five_year_plan}
                                            className="flex items-center justify-between w-full"
                                        >
                                            <span className="truncate max-w-[320px] text-left">
                                                {isLoadingObjectives ? 'Loading...' : (
                                                    filteredObjectives.find(obj =>
                                                        obj.id?.toString() === data.objective_id?.toString()
                                                    )?.objective || 'Select an objective'
                                                )}
                                            </span>
                                            <ChevronDown className="h-4 w-4 ml-2 flex-shrink-0" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="max-h-60 overflow-y-auto max-w-[400px] w-full">
                                        {filteredObjectives.length > 0 ? (
                                            filteredObjectives.map(obj => (
                                                <DropdownMenuItem
                                                    key={obj.id}
                                                    onSelect={() => {
                                                        setData('objective_id', obj.id.toString());
                                                        setData('keyresult_id', '');
                                                    }}
                                                    className="cursor-pointer w-full"
                                                    title={obj.objective}
                                                >
                                                    <span className="text-left truncate w-full block">
                                                        {obj.objective}
                                                    </span>
                                                </DropdownMenuItem>
                                            ))
                                        ) : (
                                            <DropdownMenuItem disabled>
                                                {isLoadingObjectives ? 'Loading objectives...' : 'No objectives found for this plan'}
                                            </DropdownMenuItem>
                                        )}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.objective_id} />
                            </div>
 
                            {/* Key Result Dropdown */}
                            <div className="grid gap-2">
                                <Label htmlFor="keyresult_id">Key Result</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="outline"
                                            disabled={processing || isLoadingKeyResults || !data.objective_id}
                                            className="flex items-center justify-between w-full"
                                        >
                                            <span className="truncate max-w-[320px] text-left">
                                                {isLoadingKeyResults ? 'Loading...' : (
                                                    filteredKeyResults.find(kr => kr.id.toString() === data.keyresult_id?.toString())?.name || 'Select a key result'
                                                )}
                                            </span>
                                            <ChevronDown className="h-4 w-4 ml-2 flex-shrink-0" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="max-h-60 overflow-y-auto max-w-[400px] w-full">
                                        {filteredKeyResults.length > 0 ? (
                                            filteredKeyResults.map(kr => (
                                                <DropdownMenuItem
                                                    key={kr.id}
                                                    onSelect={() => setData('keyresult_id', kr.id.toString())}
                                                    className="cursor-pointer w-full"
                                                    title={kr.name}
                                                >
                                                    <span className="text-left truncate w-full block">
                                                        {kr.name}
                                                    </span>
                                                </DropdownMenuItem>
                                            ))
                                        ) : (
                                            <DropdownMenuItem disabled>
                                                {isLoadingKeyResults ? 'Loading key results...' : 'No key results found for this objective'}
                                            </DropdownMenuItem>
                                        )}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.keyresult_id} />
                            </div>

                            {/* KPI Fields */}
                            <div className="grid gap-2">
                                <Label htmlFor="kpi">Key Performance Indicator</Label>
                                <Input
                                    id="kpi"
                                    value={data.kpi}
                                    onChange={(e) => setData('kpi', e.target.value)}
                                    placeholder="Enter KPI"
                                    disabled={processing}
                                />
                                <InputError message={errors.kpi} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="kpi_desc">Description</Label>
                                <textarea
                                    id="kpi_desc"
                                    value={data.kpi_desc}
                                    onChange={(e) => setData('kpi_desc', e.target.value)}
                                    placeholder="Enter description"
                                    disabled={processing}
                                    rows={4}
                                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <InputError message={errors.kpi_desc} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="weightage">Weightage</Label>
                                <Input
                                    id="weightage"
                                    type="number"
                                    value={data.weightage}
                                    onChange={(e) => setData('weightage', e.target.value)}
                                    placeholder="Enter weightage"
                                    disabled={processing}
                                />
                                <InputError message={errors.weightage} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="baseline">Baseline</Label>
                                <Input
                                    id="baseline"
                                    value={data.baseline}
                                    onChange={(e) => setData('baseline', e.target.value)}
                                    placeholder="Enter baseline"
                                    disabled={processing}
                                />
                                <InputError message={errors.baseline} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="baseline_year_id">Baseline Year</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing}>
                                            {financialYears.find(fy => fy.id.toString() === data.baseline_year_id?.toString())?.fiscal_year || 'Select year'}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="max-h-[300px] overflow-y-auto">
                                        {financialYears.map(fy => (
                                            <DropdownMenuItem
                                                key={fy.id}
                                                onSelect={() => setData('baseline_year_id', fy.id.toString())}
                                            >
                                                {fy.fiscal_year}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.baseline_year_id} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="target">Target</Label>
                                <Input
                                    id="target"
                                    value={data.target}
                                    onChange={(e) => setData('target', e.target.value)}
                                    placeholder="Enter target"
                                    disabled={processing}
                                />
                                <InputError message={errors.target} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="target_year_id">Target Year</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing}>
                                            {financialYears.find(fy => fy.id.toString() === data.target_year_id?.toString())?.fiscal_year || 'Select year'}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="max-h-[300px] overflow-y-auto">
                                        {financialYears.map(fy => (
                                            <DropdownMenuItem
                                                key={fy.id}
                                                onSelect={() => setData('target_year_id', fy.id.toString())}
                                            >
                                                {fy.fiscal_year}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.target_year_id} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="data_source">Data Source</Label>
                                <Input
                                    id="data_source"
                                    value={data.data_source}
                                    onChange={(e) => setData('data_source', e.target.value)}
                                    placeholder="Enter data source"
                                    disabled={processing}
                                />
                                <InputError message={errors.data_source} />
                            </div>

                            {/* Measurement Unit Dropdown */}
                            <div className="grid gap-2">
                                <Label htmlFor="measurement_unit">Measurement Unit</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing}>
                                            {data.measurement_unit || 'Select measurement unit'}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {['Percentage', 'Number', 'Working Hour', 'Working Day', 'Process', 'Timeline'].map((unit) => (
                                            <DropdownMenuItem
                                                key={unit}
                                                onSelect={() => setData('measurement_unit', unit)}
                                            >
                                                {unit}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.measurement_unit} />
                            </div>

                            <div className="flex gap-4 mt-2">
                                <div className="w-1/2">
                                    <Button
                                        type="submit"
                                        className="rounded-full text-xs py-1.5 h-8 w-full"
                                        disabled={processing || !data.five_year_plan || !data.objective_id || !data.keyresult_id || !data.kpi}
                                    >
                                        {processing
                                            ? (kpi ? 'Updating...' : 'Creating...')
                                            : (kpi ? 'Update' : 'Create')}
                                    </Button>
                                </div>
                                <div className="w-1/2">
                                    <Link
                                        href={route('create-strategy-plan', { tab: 'kpi' })}
                                        className="inline-flex items-center justify-center rounded-full text-xs font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-full transition-colors duration-200"
                                    >
                                        Cancel
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}