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
    title: 'Subjects',
    href: '/subjects',
  },
  {
    title: 'Form',
    href: '#',
  },
];

const levels = [
  'Primary',
  'Secondary',
  'Tertiary',
  'Professional',
  'Other'
];

export default function SubjectForm({ authUserId, subject }) {
  const isEditing = !!subject?.id;
  const { data, setData, post, put, processing, errors } = useForm({
    course_name: subject?.course_name || '',
    target_audience: subject?.target_audience || '',
    level: subject?.level || '',
    created_by: authUserId
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      put(route('subjects.update', subject.id), data);
    } else {
      post(route('subjects.store'), data);
    }
  };

  return (
    <AppLayout>
      <Head title={isEditing ? "Edit Subject" : "Create Subject"} />
      <div className="flex h-full flex-col gap-4 rounded-xl p-4">
        <div className="flex justify-end">
          <Link href={route('subjects.index')} className='text-indigo-500 underline'>
            Back to Subjects
          </Link>
        </div>
        <div className="p-4 rounded-xl flex justify-center">
          <form className="flex flex-col gap-6 w-full max-w-md" onSubmit={handleSubmit}>
            <div className="grid gap-6">
              {/* Course Name */}
              <div className="grid gap-2">
                <Label htmlFor="course_name">Course Name</Label>
                <Input
                  id="course_name"
                  value={data.course_name}
                  onChange={(e) => setData('course_name', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.course_name} />
              </div>

              {/* Target Audience */}
              <div className="grid gap-2">
                <Label htmlFor="target_audience">Target Audience</Label>
                <Input
                  id="target_audience"
                  value={data.target_audience}
                  onChange={(e) => setData('target_audience', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.target_audience} />
              </div>

              {/* Level Dropdown */}
              <div className="grid gap-2">
                <Label htmlFor="level">Level</Label>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" disabled={processing}>
                      {data.level || 'Select Level'}
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {levels.map((level) => (
                      <DropdownMenuItem
                        key={level}
                        onSelect={() => setData('level', level)}
                      >
                        {level}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <InputError message={errors.level} />
              </div>
            </div>

            <div className="flex gap-4 mt-2">
              <div className="w-1/2">
                <Button
                  type="submit"
                  className="rounded-full text-xs py-1.5 h-8 w-full"
                  disabled={processing || !data.course_name || !data.target_audience || !data.level}
                >
                  {processing
                    ? (isEditing ? 'Updating...' : 'Creating...')
                    : (isEditing ? 'Update' : 'Create')}
                </Button>
              </div>
              <div className="w-1/2">
                <Link href={route('subjects.index')}>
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