import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronDown } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from '@/components/ui/dropdown-menu';

interface FiveYearPlan {
    id: number;
    five_year_plan_name: string;
}

interface Objective {
    id?: number;
    five_year_plan?: number;
    objective?: string;
    objective_desc?: string;
}

export default function ObjectiveForm({ 
    fiveyearPlans, 
    objective = null, 
    initialPlanId = '' 
}: { 
    fiveyearPlans: FiveYearPlan[], 
    objective: Objective | null,
    initialPlanId?: string | number
}) {
    const isEditing = !!objective;

    const { data, setData, post, put, processing, errors } = useForm({
        five_year_plan: objective?.five_year_plan ? Number(objective.five_year_plan) : (initialPlanId ? Number(initialPlanId) : ''),
        objective: objective?.objective || '',
        objective_desc: objective?.objective_desc || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!data.five_year_plan || !data.objective) return;
        if (isEditing && objective?.id) {
            put(route('objectives.update', objective.id), data);
        } else {
            post(route('objectives.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={isEditing ? 'Edit Objective' : 'Create Objective'} />
            <div className="flex h-full flex-col gap-4 rounded-xl p-4">
                {/* <div className="flex justify-end">
                    <Link href={route('objectives.index')} className='text-indigo-500 underline'>Back to Objectives</Link>
                </div> */}
                <div className="p-4 rounded-xl flex justify-center">
                    <form className="flex flex-col gap-6 w-full max-w-md" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            {/* Dropdown for Five Year Plan */}
                            <div className="grid gap-2">
                                <Label htmlFor="five_year_plan">Five Year Plan</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing}>
                                            {fiveyearPlans.find(plan => Number(plan.id) === Number(data.five_year_plan))?.five_year_plan_name || 'Select a plan'}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {fiveyearPlans.map((plan) => (
                                            <DropdownMenuItem
                                                key={plan.id}
                                                onSelect={() => setData('five_year_plan', plan.id)}
                                            >
                                                {plan.five_year_plan_name}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.five_year_plan} />
                            </div>

                            {/* Objective Input */}
                            <div className="grid gap-2">
                                <Label htmlFor="objective">Objective</Label>
                                <Input
                                    id="objective"
                                    type="text"
                                    required
                                    value={data.objective}
                                    onChange={(e) => setData('objective', e.target.value)}
                                    placeholder="Enter objective"
                                    disabled={processing}
                                />
                                <InputError message={errors.objective} />
                            </div>

                            {/* Objective Description Input */}
                            <div className="grid gap-2">
                                <Label htmlFor="objective_desc">Objective Description</Label>
                                <Input
                                    id="objective_desc"
                                    type="text"
                                    value={data.objective_desc}
                                    onChange={(e) => setData('objective_desc', e.target.value)}
                                    placeholder="Enter objective description"
                                    disabled={processing}
                                />
                                <InputError message={errors.objective_desc} />
                            </div>

                            <div className="flex gap-4 mt-2">
                                <div className="w-1/2">
                                    <Button
                                        type="submit"
                                        className="rounded-full text-xs py-1.5 h-8 w-full"
                                        disabled={processing || !data.five_year_plan || !data.objective}
                                    >
                                        {processing
                                            ? (isEditing ? 'Updating...' : 'Creating...')
                                            : (isEditing ? 'Update' : 'Create')}
                                    </Button>
                                </div>
                                <div className="w-1/2">
                                    <Link href={route('strategy-update.index')}>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            className="rounded-full text-xs py-1.5 h-8 w-full"
                                            disabled={processing}
                                        >
                                            Cancel
                                        </Button>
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