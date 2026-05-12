import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import InputError from '@/components/input-error';
import { Textarea } from "@/components/ui/textarea";
import { ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';

const breadcrumbs = [
  {
    title: 'Integrity Programs',
    href: '/integrity-programs',
  },
  {
    title: 'Form',
    href: '#',
  },
];

export default function IntegrityProgramsForm({ authUserId, program }) {
  const isEditing = !!program?.id;
  const { data, setData, post, put, processing, errors } = useForm({
    year: program?.year || '',
    agency_type: program?.agency_type || '',
    agency_name: program?.agency_name || '',
    program_name: program?.program_name || '',
    program_objective: program?.program_objective || '',
    program_description: program?.program_description || '',
    program_duration: program?.program_duration || '',
    male_participants: program?.male_participants || '',
    female_participants: program?.female_participants || '',
    total_participants: program?.total_participants || '',
    created_by: authUserId
  });

  // Generate years for dropdown (last 10 years and next 2 years)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 13 }, (_, i) => (currentYear - 10 + i).toString());

  // Agency types options
  const agencyTypes = [
    'Government',
    'Private',
    'NGO',
    'International Organization',
    'Academic Institution',
    'Other'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      put(route('integrity-programs.update', program.id), data);
    } else {
      post(route('integrity-programs.store'), data);
    }
  };

  return (
    <AppLayout>
      <Head title={isEditing ? "Edit Integrity Program" : "Create Integrity Program"} />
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
                    {years.map((year) => (
                      <DropdownMenuItem
                        key={year}
                        onSelect={() => setData('year', year)}
                      >
                        {year}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <InputError message={errors.year} />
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
                    {agencyTypes.map((type) => (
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

              {/* Agency Name */}
              <div className="grid gap-2">
                <Label htmlFor="agency_name">Agency Name</Label>
                <Input
                  id="agency_name"
                  value={data.agency_name}
                  onChange={(e) => setData('agency_name', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.agency_name} />
              </div>

              {/* Program Name */}
              <div className="grid gap-2">
                <Label htmlFor="program_name">Program Name</Label>
                <Input
                  id="program_name"
                  value={data.program_name}
                  onChange={(e) => setData('program_name', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.program_name} />
              </div>

              {/* Program Objective */}
              <div className="grid gap-2">
                <Label htmlFor="program_objective">Program Objective</Label>
                <Textarea
                  id="program_objective"
                  value={data.program_objective}
                  onChange={(e) => setData('program_objective', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.program_objective} />
              </div>

              {/* Program Description */}
              <div className="grid gap-2">
                <Label htmlFor="program_description">Program Description</Label>
                <Textarea
                  id="program_description"
                  value={data.program_description}
                  onChange={(e) => setData('program_description', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.program_description} />
              </div>

              {/* Program Duration */}
              <div className="grid gap-2">
                <Label htmlFor="program_duration">Program Duration</Label>
                <Input
                  id="program_duration"
                  value={data.program_duration}
                  onChange={(e) => setData('program_duration', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.program_duration} />
              </div>

              {/* Male Participants */}
              <div className="grid gap-2">
                <Label htmlFor="male_participants">Male Participants</Label>
                <Input
                  id="male_participants"
                  type="number"
                  min="0"
                  value={data.male_participants}
                  onChange={(e) => setData('male_participants', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.male_participants} />
              </div>

              {/* Female Participants */}
              <div className="grid gap-2">
                <Label htmlFor="female_participants">Female Participants</Label>
                <Input
                  id="female_participants"
                  type="number"
                  min="0"
                  value={data.female_participants}
                  onChange={(e) => setData('female_participants', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.female_participants} />
              </div>

              {/* Total Participants */}
              <div className="grid gap-2">
                <Label htmlFor="total_participants">Total Participants</Label>
                <Input
                  id="total_participants"
                  type="number"
                  min="0"
                  value={data.total_participants}
                  onChange={(e) => setData('total_participants', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.total_participants} />
              </div>
            </div>

            <div className="flex gap-4 mt-2">
              <div className="w-1/2">
                <Button
                  type="submit"
                  className="rounded-full text-xs py-1.5 h-8 w-full"
                  disabled={processing || !data.year || !data.agency_type || !data.agency_name || !data.program_name}
                >
                  {processing
                    ? (isEditing ? 'Updating...' : 'Creating...')
                    : (isEditing ? 'Update' : 'Create')}
                </Button>
              </div>
              <div className="w-1/2">
                <Link href={route('integrity-programs.index')}>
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