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
    title: 'Corruption Risk Management Records',
    href: '/corruption-risk-management',
  },
  {
    title: 'Form',
    href: '#',
  },
];

export default function CorruptionRiskManagementRecordsForm({ record }) {
  const isEditing = !!record?.id;
  const { data, setData, post, put, processing, errors } = useForm({
    year: record?.year || '',
    agency: record?.agency || '',
    findings: record?.findings || '',
    remards: record?.remards || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      put(route('corruption-risk-management.update', record.id), data);
    } else {
      post(route('corruption-risk-management.store'), data);
    }
  };

  return (
    <AppLayout>
      <Head title={isEditing ? "Edit Record" : "Create Record"} />
      <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
       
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

              {/* Agency */}
              <div className="grid gap-2">
                <Label htmlFor="agency">Agency</Label>
                <Input
                  id="agency"
                  value={data.agency}
                  onChange={(e) => setData('agency', e.target.value)}
                  placeholder="Enter agency"
                  disabled={processing}
                />
                <InputError message={errors.agency} />
              </div>

              {/* Findings */}
              <div className="grid gap-2">
                <Label htmlFor="findings">Findings</Label>
                <Input
                  id="findings"
                  value={data.findings}
                  onChange={(e) => setData('findings', e.target.value)}
                  placeholder="Enter findings"
                  disabled={processing}
                />
                <InputError message={errors.findings} />
              </div>

              {/* Remarks */}
              <div className="grid gap-2">
                <Label htmlFor="remards">Remarks</Label>
                <Input
                  id="remards"
                  value={data.remards}
                  onChange={(e) => setData('remards', e.target.value)}
                  placeholder="Enter remarks (optional)"
                  disabled={processing}
                />
                <InputError message={errors.remards} />
              </div>
            </div>

            <div className="flex gap-4 mt-2">
              <div className="w-1/2">
                <Button
                  type="submit"
                  className="rounded-full text-xs py-1.5 h-8 w-full"
                  disabled={processing || !data.year || !data.agency || !data.findings}
                >
                  {processing
                    ? (isEditing ? 'Updating...' : 'Creating...')
                    : (isEditing ? 'Update' : 'Create')}
                </Button>
              </div>
              <div className="w-1/2">
                <Link href={route('corruption-risk-management.index')}>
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