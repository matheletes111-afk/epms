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
    title: 'Scoping Studies',
    href: '/scoping-studies',
  },
  {
    title: 'Form',
    href: '#',
  },
];

interface Study {
  scoping_studies_id?: number;
  year?: string;
  study_name?: string;
  study_scope?: string;
  remarks?: string;
  published_date?: string;
  end_date?: string;
  published_by?: string;
}

export default function ScopingStudiesForm({ authUserId, study }: { authUserId: number; study: Study | null }) {
  const isEditing = !!study?.scoping_studies_id;
  const { data, setData, post, put, processing, errors } = useForm({
    year: study?.year || '',
    study_name: study?.study_name || '',
    study_scope: study?.study_scope || '',
    remarks: study?.remarks || '',
    published_date: study?.published_date ? new Date(study.published_date).toISOString().split('T')[0] : '',
    end_date: study?.end_date ? new Date(study.end_date).toISOString().split('T')[0] : '',
    published_by: study?.published_by || '',
    created_by: authUserId
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      put(route('scoping-studies.update', study.scoping_studies_id), data);
    } else {
      post(route('scoping-studies.store'), data);
    }
  };

  return (
    <AppLayout>
      <Head title={isEditing ? "Edit Scoping Study" : "Create Scoping Study"} />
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

              {/* Study Name */}
              <div className="grid gap-2">
                <Label htmlFor="study_name">Study Name</Label>
                <Input
                  id="study_name"
                  value={data.study_name}
                  onChange={(e) => setData('study_name', e.target.value)}
                  placeholder="Enter study name"
                  disabled={processing}
                />
                <InputError message={errors.study_name} />
              </div>

              {/* Study Scope */}
              <div className="grid gap-2">
                <Label htmlFor="study_scope">Study Scope</Label>
                <Input
                  id="study_scope"
                  value={data.study_scope}
                  onChange={(e) => setData('study_scope', e.target.value)}
                  placeholder="Enter study scope"
                  disabled={processing}
                />
                <InputError message={errors.study_scope} />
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

              {/* Published Date */}
              <div className="grid gap-2">
                <Label htmlFor="published_date">Published Date</Label>
                <Input
                  id="published_date"
                  type="date"
                  value={data.published_date}
                  onChange={(e) => setData('published_date', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.published_date} />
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

              {/* Published By */}
              <div className="grid gap-2">
                <Label htmlFor="published_by">Published By</Label>
                <Input
                  id="published_by"
                  value={data.published_by}
                  onChange={(e) => setData('published_by', e.target.value)}
                  placeholder="Enter publisher"
                  disabled={processing}
                />
                <InputError message={errors.published_by} />
              </div>
            </div>

            <div className="flex gap-4 mt-2">
              <div className="w-1/2">
                <Button
                  type="submit"
                  className="rounded-full text-xs py-1.5 h-8 w-full"
                  disabled={processing || !data.year || !data.study_name}
                >
                  {processing
                    ? (isEditing ? 'Updating...' : 'Creating...')
                    : (isEditing ? 'Update' : 'Create')}
                </Button>
              </div>
              <div className="w-1/2">
                <Link href={route('scoping-studies.index')}>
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