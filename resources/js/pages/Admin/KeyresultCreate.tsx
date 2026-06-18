import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm, Link } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import Select from 'react-select';
import { ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create Keyresults',
        href: '/keyresults/create',
    },
];

interface Objective {
    id: number;
    objective: string;
    objective_desc?: string;
}

interface FiveYearPlan {
    id: number;
    five_year_plan_name: string;
    objectives_count: number;
}

interface Keyresult {
    id?: number;
    five_year_plan?: number;
    objective_id?: number;
    key_result?: string;
    key_result_desc?: string;
}

export default function KeyresultCreate({
    keyresult = null,
    objectives,
    fiveyearPlans,
    initialPlanId,
    initialObjectiveId = '',
    departments = [],
    responsible_department_data = []
}: {
    keyresult: Keyresult | null;
    objectives: { data: Objective[] };
    fiveyearPlans: FiveYearPlan[];
    initialPlanId: number;
    initialObjectiveId?: string | number;
    departments: any[];
    responsible_department_data: any[];
}) {
    const [filteredObjectives, setFilteredObjectives] = useState<Objective[]>(
        Array.isArray(objectives?.data) ? objectives.data : []
    );
    const [isLoadingObjectives, setIsLoadingObjectives] = useState(false);

    const { data, setData, post, put, processing, errors } = useForm({
        five_year_plan: keyresult?.five_year_plan || initialPlanId || '',
        objective_id: keyresult?.objective_id || initialObjectiveId || '',
        key_result: keyresult?.key_result || '',
        key_result_desc: keyresult?.key_result_desc || '',
        responsible_department_data: responsible_department_data || [],
    });

    console.log(data);

    // Helper function to safely parse JSON
    function safeParseJSON(str: string) {
        try {
            return JSON.parse(str.replace(/'/g, '"'));
        } catch (e) {
            console.error('Error parsing JSON:', e);
            return [];
        }
    }

    // Fetch objectives when five year plan changes
    useEffect(() => {
        if (data.five_year_plan) {
            fetchObjectives(data.five_year_plan);
        } else {
            setFilteredObjectives([]);
        }
    }, [data.five_year_plan]);

    const fetchObjectives = async (planId: number) => {
        setIsLoadingObjectives(true);
        try {
            const response = await axios.get(route('objectives.by-plan', {
                five_year_plan_id: planId
            }));

            const objectivesData = Array.isArray(response.data?.data)
                ? response.data.data
                : [];

            setFilteredObjectives(objectivesData);

            if (!objectivesData.some(obj => obj.id?.toString() === data.objective_id?.toString())) {
                setData('objective_id', '');
            }
        } catch (error) {
            console.error('Error fetching objectives:', error);
            setFilteredObjectives([]);
        } finally {
            setIsLoadingObjectives(false);
        }
    };

    const handlePlanChange = (planId: number) => {
        setData('five_year_plan', planId);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const formData = {
            ...data,
            five_year_plan: parseInt(data.five_year_plan),
            objective_id: parseInt(data.objective_id),
            responsible_department: JSON.stringify(data.responsible_department)
        };

        if (keyresult?.id) {
            put(route('keyresults.update', keyresult.id), formData);
        } else {
            post(route('keyresults.store'), formData);
        }
    };

    console.log('current responsible_department:', data.responsible_department);

    return (
        <AppLayout>
            <Head title={keyresult ? "Edit Keyresult" : "Create Keyresult"} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                {/* <div className="flex justify-end">
                    <Link href={route('keyresults.index')} className='text-indigo-500 underline'>
                        Back to Keyresults
                    </Link>
                </div> */}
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
                                                onSelect={() => setData('five_year_plan', plan.id)}
                                            >
                                                {plan.five_year_plan_name}
                                                <span className="ml-2 text-xs text-gray-500">
                                                    ({plan.objectives_count} objectives)
                                                </span>
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.five_year_plan} />
                            </div>

                             {/* Objective Dropdown */}
                            <div className="grid gap-2">
                                <Label htmlFor="objective_id">Select Objective</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="outline"
                                            disabled={processing || isLoadingObjectives || !data.five_year_plan}
                                            className="flex items-center justify-between w-full"
                                        >
                                            <span className="truncate max-w-[320px] text-left">
                                                {isLoadingObjectives ? 'Loading...' : (
                                                    filteredObjectives.find(obj => obj.id.toString() === data.objective_id?.toString())?.objective || 'Select an objective'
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
                                                    onSelect={() => setData('objective_id', obj.id)}
                                                    className="flex flex-col items-start cursor-pointer w-full"
                                                    title={obj.objective}
                                                >
                                                    <span className="font-medium text-left truncate w-full block">
                                                        {obj.objective}
                                                    </span>
                                                    {obj.objective_desc && (
                                                        <span className="text-xs text-gray-500 text-left truncate w-full block" title={obj.objective_desc}>
                                                            {obj.objective_desc}
                                                        </span>
                                                    )}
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

                            {/* Key Result Input */}
                            <div className="grid gap-2">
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
                            <div className="grid gap-2">
                                <Label htmlFor="key_result_desc">Key Result Description</Label>
                                <Input
                                    id="key_result_desc"
                                    type="text"
                                    value={data.key_result_desc}
                                    onChange={(e) => setData('key_result_desc', e.target.value)}
                                    placeholder="Enter key result description (optional)"
                                    disabled={processing}
                                />
                                <InputError message={errors.key_result_desc} />
                            </div>

                            {/* Responsible Department Multi-Select */}
                            <div className="grid gap-2">
                                <Label htmlFor="responsible_department">Responsible Department</Label>
                                <table className="w-full border border-gray-300 text-sm">
                                    <thead className="bg-gray-100">
                                        <tr>
                                            <th className="p-2 text-left">
                                                <label className="inline-flex items-center">
                                                    <input
                                                        type="checkbox"
                                                        checked={departments.length > 0 && data.responsible_department_data.length === departments.length}
                                                        onChange={(e) => {
                                                            if (e.target.checked) {
                                                                const allDepts = departments.map(dept => {
                                                                    const existing = data.responsible_department_data.find(d => String(d.value) === String(dept.value));
                                                                    return existing || {
                                                                        value: dept.value,
                                                                        weightage: '',
                                                                        remarks: ''
                                                                    };
                                                                });
                                                                setData("responsible_department_data", allDepts);
                                                            } else {
                                                                setData("responsible_department_data", []);
                                                            }
                                                        }}
                                                    />
                                                    <span className="ml-2 font-bold text-blue-600">SELECT ALL</span>
                                                </label>
                                            </th>
                                            <th className="p-2 text-left">Weightage (%)</th>
                                            <th className="p-2 text-left">Remarks</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {departments.map((dept) => {
                                            const selected = Array.isArray(data.responsible_department_data)
                                                ? data.responsible_department_data.find((d) => String(d.value) === String(dept.value))
                                                : null;

                                            return (
                                                <tr key={dept.value} className="border-t">
                                                    <td className="p-2">
                                                        <label className="inline-flex items-center">
                                                            <input
                                                                type="checkbox"
                                                                checked={!!selected}
                                                                onChange={(e) => {
                                                                    let updated = Array.isArray(data.responsible_department_data)
                                                                        ? [...data.responsible_department_data]
                                                                        : [];

                                                                    if (e.target.checked) {
                                                                        updated.push({
                                                                            value: dept.value,
                                                                            weightage: '',
                                                                            remarks: ''
                                                                        });
                                                                    } else {
                                                                        updated = updated.filter((d) => String(d.value) !== String(dept.value));
                                                                    }

                                                                    setData("responsible_department_data", updated);
                                                                }}
                                                            />
                                                            <span className="ml-2">{dept.label}</span>
                                                        </label>
                                                    </td>

                                                    <td className="p-2">
                                                        {selected && (
                                                            <input
                                                                type="number"
                                                                min="0"
                                                                max="100"
                                                                className="border px-2 py-1 rounded w-full"
                                                                value={
                                                                    data.responsible_department_data.find((d) => String(d.value) === String(dept.value))?.weightage || ''
                                                                }
                                                                onChange={(e) => {
                                                                    const updated = data.responsible_department_data.map((d) =>
                                                                        String(d.value) === String(dept.value)
                                                                            ? { ...d, weightage: e.target.value }
                                                                            : d
                                                                    );
                                                                    setData("responsible_department_data", updated);
                                                                }}
                                                            />
                                                        )}
                                                    </td>

                                                    <td className="p-2">
                                                        {selected && (
                                                            <input
                                                                type="text"
                                                                className="border px-2 py-1 rounded w-full"
                                                                value={
                                                                    data.responsible_department_data.find((d) => String(d.value) === String(dept.value))?.remarks || ''
                                                                }
                                                                onChange={(e) => {
                                                                    const updated = data.responsible_department_data.map((d) =>
                                                                        String(d.value) === String(dept.value)
                                                                            ? { ...d, remarks: e.target.value }
                                                                            : d
                                                                    );
                                                                    setData("responsible_department_data", updated);
                                                                }}
                                                            />
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                                <InputError message={errors.responsible_department} />
                            </div>

                            <div className="flex gap-4 mt-2">
                                <div className="w-1/2">
                                    <Button
                                        type="submit"
                                        className="rounded-full text-xs py-1.5 h-8 w-full"
                                        disabled={processing || !data.five_year_plan || !data.objective_id || !data.key_result}
                                    >
                                        {processing
                                            ? (keyresult ? 'Updating...' : 'Creating...')
                                            : (keyresult ? 'Update' : 'Create')}
                                    </Button>
                                </div>
                                <div className="w-1/2">
                                    <Link
                                        href={route('create-strategy-plan', { tab: 'keyResult' })}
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