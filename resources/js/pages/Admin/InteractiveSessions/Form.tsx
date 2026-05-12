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
    title: 'Interactive Sessions',
    href: '/interactive-sessions',
  },
  {
    title: 'Form',
    href: '#',
  },
];

export default function InteractiveSessionsForm({ session }) {
  const isEditing = !!session?.id;
  const { data, setData, post, put, processing, errors } = useForm({
    year: session?.year || '',
    start_date: session?.start_date ? new Date(session.start_date).toISOString().split('T')[0] : '',
    end_date: session?.end_date ? new Date(session.end_date).toISOString().split('T')[0] : '',
    agency_type: session?.agency_type || '',
    agency_name: session?.agency_name || '',
    target_group: session?.target_group || '',
    no_of_males_participants: session?.no_of_males_participants || '',
    no_of_female_participants: session?.no_of_female_participants || '',
    remarks: session?.remarks || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      put(route('interactive-sessions.update', session.id), data);
    } else {
      post(route('interactive-sessions.store'), data);
    }
  };

  return (
    <AppLayout>
      <Head title={isEditing ? "Edit Session" : "Create Session"} />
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
                    {['2023', '2024', '2025'].map(year => (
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

              {/* Agency Type */}
              <div className="grid gap-2">
                <Label htmlFor="agency_type">Agency Type</Label>
                <Input
                  id="agency_type"
                  value={data.agency_type}
                  onChange={(e) => setData('agency_type', e.target.value)}
                  disabled={processing}
                />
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

              {/* Target Group */}
              <div className="grid gap-2">
                <Label htmlFor="target_group">Target Group</Label>
                <Input
                  id="target_group"
                  value={data.target_group}
                  onChange={(e) => setData('target_group', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.target_group} />
              </div>

              {/* Male Participants */}
              <div className="grid gap-2">
                <Label htmlFor="no_of_males_participants">Number of Male Participants</Label>
                <Input
                  id="no_of_males_participants"
                  type="number"
                  min="0"
                  value={data.no_of_males_participants}
                  onChange={(e) => setData('no_of_males_participants', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.no_of_males_participants} />
              </div>

              {/* Female Participants */}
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
                  disabled={processing || !data.year || !data.start_date || !data.end_date || !data.agency_type || !data.agency_name || !data.target_group}
                >
                  {processing
                    ? (isEditing ? 'Updating...' : 'Creating...')
                    : (isEditing ? 'Update' : 'Create')}
                </Button>
              </div>
              <div className="w-1/2">
                <Link href={route('interactive-sessions.index')}>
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