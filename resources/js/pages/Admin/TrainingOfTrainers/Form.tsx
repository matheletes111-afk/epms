import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import InputError from '@/components/input-error';
import { ChevronDown } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from '@/components/ui/dropdown-menu';

const breadcrumbs = [
    {
        title: 'Training of Trainers',
        href: '/training-of-trainers',
    },
    {
        title: 'Form',
        href: '#',
    },
];

export default function TrainingOfTrainersForm({ authUserId, training }) {
    const isEditing = !!training?.id;
    const { data, setData, post, put, processing, errors } = useForm({
        year: training?.year || '',
        start_date: training?.start_date ? new Date(training.start_date).toISOString().split('T')[0] : '',
        end_date: training?.end_date ? new Date(training.end_date).toISOString().split('T')[0] : '',
        agency_type: training?.agency_type || '',
        agency_name: training?.agency_name || '',
        tag_group: training?.tag_group || '',
        no_of_male_participants: training?.no_of_male_participants || '',
        no_of_female_participants: training?.no_of_female_participants || '',
        remarks: training?.remarks || '',
        created_by: authUserId
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEditing) {
            put(route('training-of-trainers.update', training.id), data);
        } else {
            post(route('training-of-trainers.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={isEditing ? "Edit Training of Trainers" : "Create Training of Trainers"} />
            <div className="flex h-full flex-col gap-4 rounded-xl p-4">
              
                <div className="p-4 rounded-xl flex justify-center">
                    <form className="flex flex-col gap-6 w-full max-w-md" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            {/* Year Dropdown */}
                            <div className="grid gap-2">
                                <Label htmlFor="year">Year</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing}>
                                            {data.year || 'Select Year'}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {Array.from({ length: 10 }, (_, i) => {
                                            const year = new Date().getFullYear() - i;
                                            return (
                                                <DropdownMenuItem
                                                    key={year}
                                                    onSelect={() => setData('year', year.toString())}
                                                >
                                                    {year}
                                                </DropdownMenuItem>
                                            );
                                        })}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.year} />
                            </div>

                            {/* Start Date */}
                            <div className="grid gap-2">
                                <Label htmlFor="start_date">Start Date</Label>
                                <Input
                                    id="start_date"
                                    type="date"
                                    value={data.start_date}
                                    onChange={(e) => setData('start_date', e.target.value)}
                                    disabled={processing}
                                />
                                <InputError message={errors.start_date} />
                            </div>

                            {/* End Date */}
                            <div className="grid gap-2">
                                <Label htmlFor="end_date">End Date</Label>
                                <Input
                                    id="end_date"
                                    type="date"
                                    value={data.end_date}
                                    onChange={(e) => setData('end_date', e.target.value)}
                                    disabled={processing}
                                />
                                <InputError message={errors.end_date} />
                            </div>

                            {/* Agency Type Dropdown */}
                            <div className="grid gap-2">
                                <Label htmlFor="agency_type">Agency Type</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing}>
                                            {data.agency_type || 'Select Agency Type'}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {['Government', 'NGO', 'Private', 'International', 'Academic'].map(type => (
                                            <DropdownMenuItem
                                                key={type}
                                                onSelect={() => setData('agency_type', type)}
                                            >
                                                {type}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.agency_type} />
                            </div>

                            {/* Agency Name Dropdown */}
                            <div className="grid gap-2">
                                <Label htmlFor="agency_name">Agency Name</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing}>
                                            {data.agency_name || 'Select Agency'}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {['Ministry of Education', 'UNICEF', 'Save the Children', 'World Bank', 'Local University', 'Other'].map(name => (
                                            <DropdownMenuItem
                                                key={name}
                                                onSelect={() => setData('agency_name', name)}
                                            >
                                                {name}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.agency_name} />
                            </div>

                            {/* Tag Group (Target Group) Dropdown */}
                            <div className="grid gap-2">
                                <Label htmlFor="tag_group">Target Group</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing}>
                                            {data.tag_group || 'Select Target Group'}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {['Teachers', 'School Administrators', 'Education Officers', 'Community Leaders', 'Parents', 'Students'].map(group => (
                                            <DropdownMenuItem
                                                key={group}
                                                onSelect={() => setData('tag_group', group)}
                                            >
                                                {group}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.tag_group} />
                            </div>

                            {/* Number of Male Participants */}
                            <div className="grid gap-2">
                                <Label htmlFor="no_of_male_participants">Number of Male Participants</Label>
                                <Input
                                    id="no_of_male_participants"
                                    type="number"
                                    min="0"
                                    value={data.no_of_male_participants}
                                    onChange={(e) => setData('no_of_male_participants', e.target.value)}
                                    disabled={processing}
                                />
                                <InputError message={errors.no_of_male_participants} />
                            </div>

                            {/* Number of Female Participants */}
                            <div className="grid gap-2">
                                <Label htmlFor="no_of_female_participants">Number of Female Participants</Label>
                                <Input
                                    id="no_of_female_participants"
                                    type="number"
                                    min="0"
                                    value={data.no_of_female_participants}
                                    onChange={(e) => setData('no_of_female_participants', e.target.value)}
                                    disabled={processing}
                                />
                                <InputError message={errors.no_of_female_participants} />
                            </div>

                            {/* Remarks */}
                            <div className="grid gap-2">
                                <Label htmlFor="remarks">Remarks</Label>
                                <Input
                                    id="remarks"
                                    value={data.remarks}
                                    onChange={(e) => setData('remarks', e.target.value)}
                                    placeholder="Enter remarks (optional)"
                                    disabled={processing}
                                />
                                <InputError message={errors.remarks} />
                            </div>
                        </div>

                        <div className="flex gap-4 mt-2">
                            <div className="w-1/2">
                                <Button
                                    type="submit"
                                    className="rounded-full text-xs py-1.5 h-8 w-full"
                                    disabled={processing || !data.year || !data.start_date || !data.end_date || !data.agency_type || !data.agency_name || !data.tag_group}
                                >
                                    {processing
                                        ? (isEditing ? 'Updating...' : 'Creating...')
                                        : (isEditing ? 'Update' : 'Create')}
                                </Button>
                            </div>
                            <div className="w-1/2">
                                <Link href={route('training-of-trainers.index')}>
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
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}