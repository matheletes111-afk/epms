import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { Textarea } from "@/components/ui/textarea";

const breadcrumbs = [
  {
    title: 'Courses',
    href: '/courses',
  },
  {
    title: 'Form',
    href: '#',
  },
];

const deliveryChannels = [
  'Online',
  'In-Person',
  'Hybrid',
  'Self-Paced',
  'Blended Learning',
  'Webinar',
  'Workshop'
];

export default function CoursesForm({ authUserId, course }) {
  const isEditing = !!course?.id;
  const { data, setData, post, put, processing, errors } = useForm({
    year: course?.year || new Date().getFullYear().toString(),
    course_name: course?.course_name || '',
    course_objective: course?.course_objective || '',
    course_desc: course?.course_desc || '',
    course_duration: course?.course_duration || '',
    course_delivery_channel: course?.course_delivery_channel || '',
    created_by: authUserId
  });

  // Generate years for dropdown (last 10 years and next 2 years)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 13 }, (_, i) => (currentYear - 10 + i).toString());

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      put(route('courses.update', course.id), data);
    } else {
      post(route('courses.store'), data);
    }
  };

  return (
    <AppLayout>
      <Head title={isEditing ? "Edit Course" : "Create Course"} />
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

              {/* Course Objective */}
              <div className="grid gap-2">
                <Label htmlFor="course_objective">Course Objective</Label>
                <Input
                  id="course_objective"
                  value={data.course_objective}
                  onChange={(e) => setData('course_objective', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.course_objective} />
              </div>

              {/* Course Description */}
              <div className="grid gap-2">
                <Label htmlFor="course_desc">Course Description</Label>
                <Textarea
                  id="course_desc"
                  value={data.course_desc}
                  onChange={(e) => setData('course_desc', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.course_desc} />
              </div>

              {/* Course Duration */}
              <div className="grid gap-2">
                <Label htmlFor="course_duration">Course Duration</Label>
                <Input
                  id="course_duration"
                  value={data.course_duration}
                  onChange={(e) => setData('course_duration', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.course_duration} />
              </div>

              {/* Course Delivery Channel Dropdown */}
              <div className="grid gap-2">
                <Label htmlFor="course_delivery_channel">Delivery Channel</Label>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" disabled={processing}>
                      {data.course_delivery_channel || 'Select Delivery Channel'}
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {deliveryChannels.map((channel) => (
                      <DropdownMenuItem
                        key={channel}
                        onSelect={() => setData('course_delivery_channel', channel)}
                      >
                        {channel}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <InputError message={errors.course_delivery_channel} />
              </div>
            </div>

            <div className="flex gap-4 mt-2">
              <div className="w-1/2">
                <Button
                  type="submit"
                  className="rounded-full text-xs py-1.5 h-8 w-full"
                  disabled={processing || !data.year || !data.course_name || !data.course_objective || !data.course_desc || !data.course_duration || !data.course_delivery_channel}
                >
                  {processing
                    ? (isEditing ? 'Updating...' : 'Creating...')
                    : (isEditing ? 'Update' : 'Create')}
                </Button>
              </div>
              <div className="w-1/2">
                <Link href={route('courses.index')}>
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