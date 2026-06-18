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

export default function StrategyReviewCreate({ fiveyearPlans, objectives, keyres, kpi, strategyUpdate, kpiData }) {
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
        review_strategy_type: strategyUpdate?.review_strategy_type || '',
        review_quarter: strategyUpdate?.review_quarter || '',
        review_half_year: strategyUpdate?.review_half_year || '',
        update_remarks: strategyUpdate?.update_remarks || '',
        achieved_status: strategyUpdate?.achieved_status || '',
        review_status: strategyUpdate?.review_status || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (kpiData?.id) {
            put(route('strategys.review.update', kpiData.id), data); // Update existing record
        }
    };

    return (
        <AppLayout>
            <Head title={kpi ? "Edit KPIs" : "Create KPIs"} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex justify-end">
                    <Link href={route('create-strategy-plan', { tab: 'kpi' })} className='text-indigo-500 underline'>Cancel</Link>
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
                                <Label htmlFor="keyresult">Key Result</Label>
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
                        <div className="grid grid-cols-1 gap-6">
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
                                <Label htmlFor="kpi_desc">Key Performance Indicator Description</Label>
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
                                <Label htmlFor="weightage">Weightage</Label>
                                <Input
                                    id="weightage"
                                    type="text"
                                    required
                                    value={data.weightage}
                                    onChange={(e) => setData('weightage', e.target.value)}
                                    placeholder="Enter Weightage"
                                    disabled={processing}
                                />
                                <InputError message={errors.weightage} />
                            </div>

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
                                <Label htmlFor="baseline_year">Baseline Year</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing} className="flex items-center gap-2">
                                            {data.baseline_year || 'Select Baseline Year'}
                                            <ChevronDown className="h-4 w-4" /> {/* Caret icon */}
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem onSelect={() => setData('baseline_year', '2023')}>2023</DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => setData('baseline_year', '2024')}>2024</DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => setData('baseline_year', '2025')}>2025</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.baseline_year} />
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

                            <div className="grid gap-2">
                                <Label htmlFor="target_year">Target Year</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing} className="flex items-center gap-2">
                                            {data.target_year || 'Select Target Year'}
                                            <ChevronDown className="h-4 w-4" /> {/* Caret icon */}
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem onSelect={() => setData('target_year', '2023')}>2023</DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => setData('target_year', '2024')}>2024</DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => setData('target_year', '2025')}>2025</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.target_year} />
                            </div>
                        </div>

                        {/* Data Source Section */}
                        <div className="grid grid-cols-1 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="data_source">Data Source</Label>
                                <Input
                                    id="data_source"
                                    type="text"
                                    required
                                    value={data.data_source}
                                    onChange={(e) => setData('data_source', e.target.value)}
                                    placeholder="Enter Data Source"
                                    disabled={processing}
                                />
                                <InputError message={errors.data_source} />
                            </div>
                        </div>

                        {/* Review Details Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="review_strategy_type">Review Type</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing} className="flex items-center gap-2">
                                            {['Select Review Type', 'Quarterly Review', 'Half Yearly Review', 'Yearly Review'][data.review_strategy_type] || 'Select Review Type'}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem onSelect={() => {
                                            setData('review_strategy_type', '1');
                                            setData('review_quarter', ''); // Reset quarter when changing type
                                            setData('review_half_year', ''); // Reset half year when changing type
                                        }}>Quarterly Review</DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => {
                                            setData('review_strategy_type', '2');
                                            setData('review_quarter', ''); // Reset quarter when changing type
                                            setData('review_half_year', ''); // Reset half year when changing type
                                        }}>Half Yearly Review</DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => {
                                            setData('review_strategy_type', '3');
                                            setData('review_quarter', ''); // Reset quarter when changing type
                                            setData('review_half_year', ''); // Reset half year when changing type
                                        }}>Yearly Review</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.review_strategy_type} />
                            </div>

                            {/* Show Quarter only for Quarterly Review (type 1) */}
                            {data.review_strategy_type === '1' && (
                                <div className="grid gap-2">
                                    <Label htmlFor="review_quarter">Quarter</Label>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="outline" disabled={processing} className="flex items-center gap-2">
                                                {['Select Quarter', 'First Quarter', 'Second Quarter', 'Third Quarter', 'Fourth Quarter'][data.review_quarter] || 'Select Quarter'}
                                                <ChevronDown className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuItem onSelect={() => setData('review_quarter', '1')}>First Quarter</DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => setData('review_quarter', '2')}>Second Quarter</DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => setData('review_quarter', '3')}>Third Quarter</DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => setData('review_quarter', '4')}>Fourth Quarter</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                    <InputError message={errors.review_quarter} />
                                </div>
                            )}

                            {/* Show Half Year only for Half Yearly Review (type 2) */}
                            {data.review_strategy_type === '2' && (
                                <div className="grid gap-2">
                                    <Label htmlFor="review_half_year">Half Year</Label>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="outline" disabled={processing} className="flex items-center gap-2">
                                                {['Select Half Year', 'First Half', 'Second Half'][data.review_half_year] || 'Select Half Year'}
                                                <ChevronDown className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuItem onSelect={() => setData('review_half_year', '1')}>First Half</DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => setData('review_half_year', '2')}>Second Half</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                    <InputError message={errors.review_half_year} />
                                </div>
                            )}

                            {/* Review Status (always shown) */}
                            <div className="grid gap-2">
                                <Label htmlFor="review_status">Review Status</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing} className="flex items-center gap-2">
                                            {['Select', 'Remove', 'Revise', 'Update'][data.review_status] || 'Select'}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem onSelect={() => setData('review_status', '1')}>Remove</DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => setData('review_status', '2')}>Revise</DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => setData('review_status', '3')}>Update</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.review_status} />
                            </div>
                        </div>

                        {/* Conditionally render fields based on review_status */}
                        {data.review_status && (
                            <>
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
                            </>
                        )}

                        {/* Submit & Cancel Buttons */}
                        <div className="flex gap-4 mt-2">
                            <Button type="submit" className="w-1/2" disabled={processing}>
                                {processing ? 'Creating...' : 'Update Review'}
                            </Button>
                            <Link
                                href={route('create-strategy-plan', { tab: 'kpi' })}
                                className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 w-1/2 transition-colors duration-200"
                            >
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}