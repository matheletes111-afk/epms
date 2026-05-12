"use client";

import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format, parse, isValid } from "date-fns";

interface FiveYearPlanType {
    five_year_plan_id?: number;
    five_year_plan_name: string;
    start_date: string;
    end_date: string;
    remarks: string;
}

interface FiveYearPlanCreateProps {
    authUserId: number | string;
    fiveYearPlan?: FiveYearPlanType | null;
}

export default function FiveYearPlanCreate({ authUserId, fiveYearPlan }: FiveYearPlanCreateProps) {
    const { data, setData, post, put, processing, errors } = useForm<{
        five_year_plan_name: string;
        start_date: string;
        end_date: string;
        remarks: string;
        created_by: number | string;
    }>({
        five_year_plan_name: fiveYearPlan?.five_year_plan_name || '',
        start_date: fiveYearPlan?.start_date || '',
        end_date: fiveYearPlan?.end_date || '',
        remarks: fiveYearPlan?.remarks || '',
        created_by: authUserId,
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (fiveYearPlan && fiveYearPlan.five_year_plan_id) {
            put(route('five-year-plans.update', { five_year_plan: fiveYearPlan.five_year_plan_id }), {
                ...data,
            });
        } else {
            post(route('five-year-plans.store'), data);
        }
    };

    const parseDate = (dateString: string) => {
        if (!dateString) return null;
        const parsedDate = parse(dateString, "yyyy-MM-dd", new Date());
        return isValid(parsedDate) ? parsedDate : null;
    };


    return (
        <AppLayout>
            <Head title={fiveYearPlan ? "Edit Fiveyearplan" : "Create Fiveyearplan"} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                {/* <div className="flex justify-end">
                    <Link href={route('five-year-plans.index')} className='text-indigo-500 underline'>Back to Five year plans</Link>
                </div> */}
                <div className="p-4 rounded-xl flex justify-center">
                    <form className="flex flex-col gap-6 w-full max-w-md" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            {/* Five Year Plan Name */}
                            <div className="grid gap-2">
                                <Label htmlFor="five_year_plan_name">Five Year Plan Name</Label>
                                <Input
                                    id="five_year_plan_name"
                                    type="text"
                                    required
                                    value={data.five_year_plan_name}
                                    onChange={(e) => setData('five_year_plan_name', e.target.value)}
                                    placeholder="Enter five year plan"
                                    disabled={processing}
                                />
                                <InputError message={errors.five_year_plan_name} />
                            </div>

                            {/* Start Date */}
                            <div className="grid gap-2">
                                <Label htmlFor="start_date">Start Date</Label>
                                <div className="relative">
                                    <DatePicker
                                        selected={data.start_date ? parseDate(data.start_date) : null}
                                        onChange={(date) => setData('start_date', date ? format(date, 'yyyy-MM-dd') : '')}
                                        dateFormat="yyyy-MM-dd"
                                        className="border p-2 rounded w-full"
                                        placeholderText="Select start date"
                                    />
                                    {/* <CalendarIcon className="absolute right-3 top-2.5 text-gray-400" /> */}
                                </div>
                                <InputError message={errors.start_date} />
                            </div>

                            {/* End Date */}
                            <div className="grid gap-2">
                                <Label htmlFor="end_date">End Date</Label>
                                <div className="relative">
                                    <DatePicker
                                        selected={data.end_date ? parseDate(data.end_date) : null}
                                        onChange={(date) => setData('end_date', date ? format(date, 'yyyy-MM-dd') : '')}
                                        dateFormat="yyyy-MM-dd"
                                        className="border p-2 rounded w-full"
                                        placeholderText="Select end date"
                                    />
                                    {/* <CalendarIcon className="absolute right-3 top-2.5 text-gray-400" /> */}
                                </div>
                                <InputError message={errors.end_date} />
                            </div>

                            {/* Remarks */}
                            <div className="grid gap-2">
                                <Label htmlFor="remarks">Remarks</Label>
                                <Input
                                    id="remarks"
                                    type="text"
                                    required
                                    value={data.remarks}
                                    onChange={(e) => setData('remarks', e.target.value)}
                                    placeholder="Enter remarks"
                                    disabled={processing}
                                />
                                <InputError message={errors.remarks} />
                            </div>

                            {/* Dropdown Example removed for type safety */}

                            {/* Submit and Cancel Buttons */}
                            <div className="flex gap-4 mt-2">
                                <div className="w-1/2">
                                    <Button
                                        type="submit"
                                        className="rounded-full text-xs py-1.5 h-8 w-full"
                                        disabled={processing || !data.five_year_plan_name || !data.start_date || !data.end_date || !data.remarks}
                                    >
                                        {processing
                                            ? (fiveYearPlan ? 'Updating...' : 'Creating...')
                                            : (fiveYearPlan ? 'Update Plan' : 'Create Plan')}
                                    </Button>
                                </div>
                                <div className="w-1/2">
                                    <Link href={route('five-year-plans.index')}>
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
