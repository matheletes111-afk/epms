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
    title: 'System Studies',
    href: '/system-studies',
  },
  {
    title: 'Form',
    href: '#',
  },
];

export default function SystemStudiesForm({ authUserId, study }) {
  const isEditing = !!study?.id;
  const { data, setData, post, put, processing, errors } = useForm({
    year: study?.year || new Date().getFullYear().toString(),
    agency_name: study?.agency_name || '',
    system_study: study?.system_study || '',
    objective: study?.objective || '',
    start_date: study?.start_date ? new Date(study.start_date).toISOString().split('T')[0] : '',
    end_date: study?.end_date ? new Date(study.end_date).toISOString().split('T')[0] : '',
    remarks: study?.remarks || '',
    created_by: authUserId
  });

  // Generate years for dropdown (last 10 years and next 2 years)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 13 }, (_, i) => (currentYear - 10 + i).toString());

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      put(route('system-studies.update', study.id), data);
    } else {
      post(route('system-studies.store'), data);
    }
  };

  return (
    <AppLayout>
      <Head title={isEditing ? "Edit System Study" : "Create System Study"} />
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

              {/* System Study */}
              <div className="grid gap-2">
                <Label htmlFor="system_study">System Study</Label>
                <Input
                  id="system_study"
                  value={data.system_study}
                  onChange={(e) => setData('system_study', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.system_study} />
              </div>

              {/* Objective */}
              <div className="grid gap-2">
                <Label htmlFor="objective">Objective</Label>
                <Textarea
                  id="objective"
                  value={data.objective}
                  onChange={(e) => setData('objective', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.objective} />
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
                <Label htmlFor="end_date">End Date (Optional)</Label>
                <Input
                  id="end_date"
                  type="date"
                  value={data.end_date}
                  onChange={(e) => setData('end_date', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.end_date} />
              </div>

              {/* Remarks */}
              <div className="grid gap-2">
                <Label htmlFor="remarks">Remarks</Label>
                <Textarea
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
                  disabled={processing || !data.year || !data.agency_name || !data.system_study || !data.objective || !data.start_date}
                >
                  {processing
                    ? (isEditing ? 'Updating...' : 'Creating...')
                    : (isEditing ? 'Update' : 'Create')}
                </Button>
              </div>
              <div className="w-1/2">
                <Link href={route('system-studies.index')}>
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