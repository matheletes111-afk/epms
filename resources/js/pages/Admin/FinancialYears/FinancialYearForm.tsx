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

export default function FinancialYearForm({ fiveYearPlans, financialYear = null }: { fiveYearPlans: Array<{ id: number, five_year_plan_name: string }>, financialYear: { five_year_plan_id: number, fiscal_year: string, start_date: string, end_date: string, remarks: string, fiscal_year_id: number } | null }) {
    const isEditing = !!financialYear;
    

    const { data, setData, post, put, processing, errors } = useForm({
        five_year_plan_id: financialYear?.five_year_plan_id ? Number(financialYear.five_year_plan_id) : '',
        fiscal_year: financialYear?.fiscal_year || '',
        start_date: financialYear?.start_date || '',
        end_date: financialYear?.end_date || '',
        remarks: financialYear?.remarks || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!data.five_year_plan_id || !data.fiscal_year || !data.start_date || !data.end_date) return;

        if (isEditing) {
            // Pass the financialYear.id as a parameter for the update route
            put(route('admin.financial-years.update', financialYear.fiscal_year_id));
        } else {
            post(route('admin.financial-years.store'));
        }
    };

    return (
        <AppLayout>
            <Head title={isEditing ? 'Edit Financial Year' : 'Create Financial Year'} />
            <div className="flex h-full flex-col gap-4 rounded-xl p-4">
                {/* <div className="flex justify-end">
                    <Link href={route('admin.financial-years.index')} className='text-indigo-500 underline'>Back to Financial Years</Link>
                </div> */}
                <div className="p-4 rounded-xl flex justify-center">
                    <form className="flex flex-col gap-6 w-full max-w-md" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            {/* Dropdown for Five Year Plan */}
                            <div className="grid gap-2">
                                <Label htmlFor="five_year_plan_id">Five Year Plan</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing}>
                                            {fiveYearPlans.find(plan => Number(plan.id) === Number(data.five_year_plan_id))?.five_year_plan_name || 'Select a plan'}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {fiveYearPlans.map((plan) => (
                                            <DropdownMenuItem
                                                key={plan.id}
                                                onSelect={() => setData('five_year_plan_id', plan.id)}
                                            >
                                                {plan.five_year_plan_name}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.five_year_plan_id} />
                            </div>

                            {/* Fiscal Year Input */}
                            <div className="grid gap-2">
                                <Label htmlFor="fiscal_year">Financial Year</Label>
                                <Input
                                    id="fiscal_year"
                                    type="text"
                                    required
                                    value={data.fiscal_year}
                                    onChange={(e) => setData('fiscal_year', e.target.value)}
                                    placeholder="Enter financial year (e.g., 2023-2024)"
                                    disabled={processing}
                                />
                                <InputError message={errors.fiscal_year} />
                            </div>

                            {/* Start Date Input */}
                            <div className="grid gap-2">
                                <Label htmlFor="start_date">Start Date</Label>
                                <Input
                                    id="start_date"
                                    type="date"
                                    required
                                    value={data.start_date}
                                    onChange={(e) => setData('start_date', e.target.value)}
                                    disabled={processing}
                                />
                                <InputError message={errors.start_date} />
                            </div>

                            {/* End Date Input */}
                            <div className="grid gap-2">
                                <Label htmlFor="end_date">End Date</Label>
                                <Input
                                    id="end_date"
                                    type="date"
                                    required
                                    value={data.end_date}
                                    onChange={(e) => setData('end_date', e.target.value)}
                                    disabled={processing}
                                />
                                <InputError message={errors.end_date} />
                            </div>

                            {/* Remarks Input */}
                            <div className="grid gap-2">
                                <Label htmlFor="remarks">Remarks</Label>
                                <Input
                                    id="remarks"
                                    type="text"
                                    value={data.remarks}
                                    onChange={(e) => setData('remarks', e.target.value)}
                                    placeholder="Enter remarks (optional)"
                                    disabled={processing}
                                />
                                <InputError message={errors.remarks} />
                            </div>

                            <div className="flex gap-4 mt-2">
                                <div className="w-1/2">
                                    <Button
                                        type="submit"
                                        className="rounded-full text-xs py-1.5 h-8 w-full"
                                        disabled={processing || !data.five_year_plan_id || !data.fiscal_year || !data.start_date || !data.end_date}
                                    >
                                        {processing
                                            ? (isEditing ? 'Updating...' : 'Creating...')
                                            : (isEditing ? 'Update ' : 'Create')}
                                    </Button>
                                </div>
                                <div className="w-1/2">
                                    <Link href={route('admin.financial-years.index')}>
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