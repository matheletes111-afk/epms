import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from "@/components/ui/button";
import { Pencil, Trash, Plus } from 'lucide-react';

const breadcrumbs = [
  {
    title: 'Courses',
    href: '/courses',
  },
];

interface CourseItem {
  id: number;
  course_name: string;
  course_objective: string;
  course_duration: string;
  course_delivery_channel: string;
}

interface CoursesIndexProps {
  courses: CourseItem[];
}

export default function CoursesIndex({ courses }: CoursesIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this course?")) {
      router.delete(route('courses.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Courses" />

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Courses</h1>
          <Link href={route('courses.create')}>
            <Button
              size="sm"
              variant="outline"
              aria-label="Create Five Year Plan"
              className="flex items-center gap-2 border-none bg-transparent shadow-none hover:bg-blue-50"
            >
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500">
                <Plus className="w-4 h-4 text-white" />
              </span>
              <span className="text-blue-600 font-semibold">ADD</span>
            </Button>
          </Link>
        </div>

        <div className="overflow-x-auto bg-white shadow rounded">
          <table className="min-w-full divide-y divide-gray-200">

            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium">Course Name</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Objective</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Duration</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Delivery Channel</th>
                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center text-gray-500 px-4 py-6">
                    No courses found.
                  </td>
                </tr>
              ) : (
                courses.map((course: CourseItem) => (
                  <tr key={course.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{course.course_name}</td>
                    <td className="px-4 py-2 line-clamp-1">{course.course_objective}</td>
                    <td className="px-4 py-2">{course.course_duration}</td>
                    <td className="px-4 py-2">{course.course_delivery_channel}</td>
                    <td className="px-4 py-2 flex justify-end space-x-2">
                      <Link href={route('courses.edit', course.id)}>
                        <button
                          aria-label="Edit"
                          className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                          type="button"
                        >
                          <Pencil className="w-4 h-4 text-gray-500" />
                        </button>
                      </Link>
                      <Link href={route('participants.index', course.id)}>
  <button className="inline-flex items-center justify-center rounded p-1 hover:bg-blue-100 text-blue-600 text-xs border border-blue-500 px-2 py-1">
    E-Learning Participant
  </button>
</Link>

                      <button
                        aria-label="Delete"
                        onClick={() => handleDelete(course.id)}
                        className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                        type="button"
                      >
                        <Trash className="w-4 h-4 text-gray-500" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}