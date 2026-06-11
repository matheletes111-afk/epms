import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import InputError from '@/components/input-error';
import { useEffect } from 'react';

const breadcrumbs = [
  {
    title: 'Business Integrities',
    href: '/business-integrities',
  },
  {
    title: 'Form',
    href: '#',
  },
];

const agencyTypes = [
  { value: 'government_agency', label: 'Government Agency' },
  { value: 'private_agency', label: 'Private Agency' },
  { value: 'media_firm', label: 'Media Firm' },
];

export default function BusinessIntegrityForm({ businessIntegrity }) {
  const isEditing = !!businessIntegrity?.id;
  const { data, setData, post, put, processing, errors } = useForm({
    year: businessIntegrity?.year || '',
    agency_type: businessIntegrity?.agency_type || '',
    agency_name: businessIntegrity?.agency_name || '',
    program_name: businessIntegrity?.program_name || '',
    program_objective: businessIntegrity?.program_objective || '',
    program_description: businessIntegrity?.program_description || '',
    program_duration: businessIntegrity?.program_duration || '',
    male_participants: businessIntegrity?.male_participants || 0,
    female_participants: businessIntegrity?.female_participants || 0,
    total_participants: businessIntegrity?.total_participants || 0,
  });

  // Generate year options (last 10 years and next 5 years)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 16 }, (_, i) => (currentYear - 10 + i).toString());

  // Calculate total participants
  useEffect(() => {
    const male = parseInt(data.male_participants) || 0;
    const female = parseInt(data.female_participants) || 0;
    setData('total_participants', male + female);
  }, [data.male_participants, data.female_participants]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      put(route('admin.business-integrities.update', businessIntegrity.id), data);
    } else {
      post(route('admin.business-integrities.store'), data);
    }
  };

  return (
    <AppLayout>
      <Head title={isEditing ? "Edit Business Integrity" : "Create Business Integrity"} />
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
                      {agencyTypes.find(t => t.value === data.agency_type)?.label || 'Select Agency Type'}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {agencyTypes.map((type) => (
                      <DropdownMenuItem
                        key={type.value}
                        onSelect={() => setData('agency_type', type.value)}
                      >
                        {type.label}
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
                <Input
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
                <Input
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

              {/* Total Participants (auto-calculated) */}
              <div className="grid gap-2">
                <Label htmlFor="total_participants">Total Participants</Label>
                <Input
                  id="total_participants"
                  type="number"
                  value={data.total_participants}
                  readOnly
                  className="bg-gray-100 dark:bg-gray-800"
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
                <Link href={route('admin.business-integrities.index')}>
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