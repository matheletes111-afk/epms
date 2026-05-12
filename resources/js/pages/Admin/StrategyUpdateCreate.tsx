import { ChevronDown } from 'lucide-react'; // Import caret icon
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create KPIs',
        href: '/kpis/create',
    },
];

export default function KpiCreate({ fiveyearPlans, objectives, keyres, kpi, strategyUpdate, kpiData }) {
    const objectiveList = objectives.data;
    const KeyResList = keyres.data;
    const FiveYearPlanList = fiveyearPlans;

    const { data, setData, post, put, processing, errors } = useForm({
        five_year_plan: kpiData?.five_year_plan || '',
        objective_id: kpiData?.objective_id || '',
        keyresult_id: kpiData?.keyresult_id || '',
        kpi: kpiData?.kpi || '',
        kpi_desc: kpiData?.kpi_desc || '',
        weightage: kpiData?.weightage || '',
        baseline: kpiData?.baseline || '',
        baseline_year: kpiData?.baseline_year || '',
        target: kpiData?.target || '',
        target_year: kpiData?.target_year || '',
        data_source: kpiData?.data_source || '',
        achieved_value: strategyUpdate?.achieved_value || '',
        achieved_status: strategyUpdate?.achieved_status || '',
        update_remarks: strategyUpdate?.update_remarks || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (kpiData?.id) {
            put(route('strategys.update', kpiData.id), data); // Update existing record
        }
    };

    return (
        <AppLayout>
            <Head title={kpi ? "Edit KPIs" : "Create KPIs"} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex justify-end">
                    <Link href={route('kpis.index')} className='text-indigo-500 underline'>Back to Kpis</Link>
                </div>
                <div className="border-sidebar-border/70 dark:border-sidebar-border relative min-h-[100vh] flex-2 overflow-hidden rounded-xl border md:min-h-min">
                    <form className="flex flex-col gap-6 p-4" onSubmit={handleSubmit}>
                        {/* Five Year Plan Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="five_year_plan">Five Year Plan</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing} className="flex items-center gap-2">
                                            {FiveYearPlanList.find(obj => String(obj.id) === String(data.five_year_plan))?.five_year_plan_name || 'Select a plan'}
                                            <ChevronDown className="h-4 w-4" /> {/* Caret icon */}
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {FiveYearPlanList.map(obj => (
                                            <DropdownMenuItem key={obj.id} onSelect={() => setData('five_year_plan', String(obj.id))}>
                                                {obj.five_year_plan_name}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.five_year_plan} />
                            </div>
                        </div>

                        {/* Key Result Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="objective">Select Objective</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing} className="flex items-center gap-2">
                                            {objectiveList.find(obj => obj.id === data.objective_id)?.objective || 'Select an objective'}
                                            <ChevronDown className="h-4 w-4" /> {/* Caret icon */}
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {objectiveList.map(obj => (
                                            <DropdownMenuItem key={obj.id} onSelect={() => setData('objective_id', obj.id)}>
                                                {obj.objective}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.objective_id} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="keyresult">Select Key Result</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing} className="flex items-center gap-2">
                                            {KeyResList.find(obj => obj.id === data.keyresult_id)?.key_result || 'Select a KeyResult'}
                                            <ChevronDown className="h-4 w-4" /> {/* Caret icon */}
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {KeyResList.map(obj => (
                                            <DropdownMenuItem key={obj.id} onSelect={() => setData('keyresult_id', obj.id)}>
                                                {obj.key_result}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.keyresult_id} />
                            </div>
                        </div>

                        {/* Key Performance Indicator Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="kpi">Key Performance Indicator</Label>
                                <Input
                                    id="kpi"
                                    type="text"
                                    required
                                    value={data.kpi}
                                    onChange={(e) => setData('kpi', e.target.value)}
                                    placeholder="Enter Key Performance Indicator"
                                    disabled={processing}
                                />
                                <InputError message={errors.kpi} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="kpi_desc">KPI Description</Label>
                                <Input
                                    id="kpi_desc"
                                    type="text"
                                    required
                                    value={data.kpi_desc}
                                    onChange={(e) => setData('kpi_desc', e.target.value)}
                                    placeholder="Enter KPI Description"
                                    disabled={processing}
                                />
                                <InputError message={errors.kpi_desc} />
                            </div>
                        </div>

                        {/* Performance Standard Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="baseline">Baseline</Label>
                                <Input
                                    id="baseline"
                                    type="text"
                                    required
                                    value={data.baseline}
                                    onChange={(e) => setData('baseline', e.target.value)}
                                    placeholder="Enter Baseline"
                                    disabled={processing}
                                />
                                <InputError message={errors.baseline} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="target">Target</Label>
                                <Input
                                    id="target"
                                    type="text"
                                    required
                                    value={data.target}
                                    onChange={(e) => setData('target', e.target.value)}
                                    placeholder="Enter Target"
                                    disabled={processing}
                                />
                                <InputError message={errors.target} />
                            </div>
                        </div>

                        {/* Achievement Status Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="achieved_value">Achieved Value</Label>
                                <Input
                                    id="achieved_value"
                                    type="text"
                                    required
                                    value={data.achieved_value}
                                    onChange={(e) => setData('achieved_value', e.target.value)}
                                    placeholder="Enter Achieved Value"
                                    disabled={processing}
                                />
                                <InputError message={errors.achieved_value} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="achieved_status">Achievement Status</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing} className="flex items-center gap-2">
                                            {['Select Achievement Status', 'Achieved', 'On Track', 'At Risk'][data.achieved_status] || 'Select Achievement Status'}
                                            <ChevronDown className="h-4 w-4" /> {/* Caret icon */}
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem onSelect={() => setData('achieved_status', '1')}>Achieved</DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => setData('achieved_status', '2')}>On Track</DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => setData('achieved_status', '3')}>At Risk</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.achieved_status} />
                            </div>
                        </div>

                        {/* Remarks Section */}
                        <div className="grid grid-cols-1 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="update_remarks">Remarks</Label>
                                <Input
                                    id="update_remarks"
                                    type="text"
                                    required
                                    value={data.update_remarks}
                                    onChange={(e) => setData('update_remarks', e.target.value)}
                                    placeholder="Enter Remarks"
                                    disabled={processing}
                                />
                                <InputError message={errors.update_remarks} />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <Button type="submit" className="mt-2 w-full" disabled={processing}>
                            {processing ? 'Creating...' : 'Update Strategy'}
                        </Button>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}