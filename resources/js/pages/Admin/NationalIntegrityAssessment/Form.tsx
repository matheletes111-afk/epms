import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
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
        title: 'National Integrity Assessments',
        href: '/national-integrity-assessments',
    },
    {
        title: 'Create Assessment',
        href: '/national-integrity-assessments/create',
    },
];

interface Assessment {
    id?: number;
    series?: string;
    Score?: string;
    Level?: string;
    Remarks?: string;
}

export default function NationalIntegrityAssessmentForm({ authUserId, assessment }: { authUserId: number; assessment: Assessment | null }) {
    const isEditing = !!assessment;
    const { data, setData, post, put, processing, errors } = useForm({
        series: assessment?.series || '',
        Score: assessment?.Score || '',
        Level: assessment?.Level || '',
        Remarks: assessment?.Remarks || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEditing && assessment?.id) {
            put(route('national-integrity-assessments.update', assessment.id), data);
        } else {
            post(route('national-integrity-assessments.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={isEditing ? "Edit Assessment" : "Create Assessment"} />
            <div className="flex h-full flex-col gap-4 rounded-xl p-4">
               
                <div className="p-4 rounded-xl flex justify-center">
                    <form className="flex flex-col gap-6 w-full max-w-md" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            {/* Series Dropdown */}
                            <div className="grid gap-2">
                                <Label htmlFor="series">Series</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing}>
                                            {data.series || 'Select Year'}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {['2023', '2024', '2025'].map(year => (
                                            <DropdownMenuItem
                                                key={year}
                                                onSelect={() => setData('series', year)}
                                            >
                                                {year}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.series} />
                            </div>

                            {/* Score Input */}
                            <div className="grid gap-2">
                                <Label htmlFor="Score">Score</Label>
                                <Input
                                    id="Score"
                                    value={data.Score}
                                    onChange={(e) => setData('Score', e.target.value)}
                                    placeholder="Enter score"
                                    disabled={processing}
                                />
                                <InputError message={errors.Score} />
                            </div>

                            {/* Level Dropdown */}
                            <div className="grid gap-2">
                                <Label htmlFor="Level">Level</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing}>
                                            {data.Level || 'Select Level'}
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {['Very Good', 'Good'].map(level => (
                                            <DropdownMenuItem
                                                key={level}
                                                onSelect={() => setData('Level', level)}
                                            >
                                                {level}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.Level} />
                            </div>

                            {/* Remarks Input */}
                            <div className="grid gap-2">
                                <Label htmlFor="Remarks">Remarks</Label>
                                <Input
                                    id="Remarks"
                                    type="text"
                                    value={data.Remarks}
                                    onChange={(e) => setData('Remarks', e.target.value)}
                                    placeholder="Enter remarks (optional)"
                                    disabled={processing}
                                />
                                <InputError message={errors.Remarks} />
                            </div>

                            <div className="flex gap-4 mt-2">
                                <div className="w-1/2">
                                    <Button
                                        type="submit"
                                        className="rounded-full text-xs py-1.5 h-8 w-full"
                                        disabled={processing || !data.series || !data.Score || !data.Level}
                                    >
                                        {processing
                                            ? (isEditing ? 'Updating...' : 'Creating...')
                                            : (isEditing ? 'Update' : 'Create')}
                                    </Button>
                                </div>
                                <div className="w-1/2">
                                    <Link href={route('national-integrity-assessments.index')}>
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