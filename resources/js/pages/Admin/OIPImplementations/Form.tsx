import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import InputError from '@/components/input-error';
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const breadcrumbs = [
  {
    title: 'OIP Implementations',
    href: '/oip-implementations',
  },
  {
    title: 'Form',
    href: '#',
  },
];

export default function OIPImplementationsForm({ authUserId, implementation }) {
  const isEditing = !!implementation?.id;
  const { data, setData, post, put, processing, errors } = useForm({
    year: implementation?.year || new Date().getFullYear().toString(),
    agency_name: implementation?.agency_name || '',
    contact_email: implementation?.contact_email || '',
    contact_phone: implementation?.contact_phone || '',
    score: implementation?.score || '',
    rating: implementation?.rating || '',
    remarks: implementation?.remarks || '',
    created_by: authUserId
  });

  // Generate years for dropdown (last 10 years and next 2 years)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 13 }, (_, i) => (currentYear - 10 + i).toString());

  // Rating options
  const ratings = ['Excellent', 'Good', 'Fair', 'Poor'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      put(route('oip-implementations.update', implementation.id), data);
    } else {
      post(route('oip-implementations.store'), data);
    }
  };

  return (
    <AppLayout>
      <Head title={isEditing ? "Edit OIP Implementation" : "Create OIP Implementation"} />
      <div className="flex h-full flex-col gap-4 rounded-xl p-4">
       
        <div className="p-4 rounded-xl flex justify-center">
          <form className="flex flex-col gap-6 w-full max-w-2xl" onSubmit={handleSubmit}>
            <div className="grid gap-6 md:grid-cols-2">
              {/* Year Dropdown */}
              <div className="grid gap-2">
                <Label htmlFor="year">Year</Label>
                <Select
                  value={data.year}
                  onValueChange={(value) => setData('year', value)}
                  disabled={processing}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    {years.map((year) => (
                      <SelectItem key={year} value={year}>
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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

              {/* Contact Email */}
              <div className="grid gap-2">
                <Label htmlFor="contact_email">Contact Email</Label>
                <Input
                  id="contact_email"
                  type="email"
                  value={data.contact_email}
                  onChange={(e) => setData('contact_email', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.contact_email} />
              </div>

              {/* Contact Phone */}
              <div className="grid gap-2">
                <Label htmlFor="contact_phone">Contact Phone</Label>
                <Input
                  id="contact_phone"
                  value={data.contact_phone}
                  onChange={(e) => setData('contact_phone', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.contact_phone} />
              </div>

              {/* Score */}
              <div className="grid gap-2">
                <Label htmlFor="score">Score</Label>
                <Input
                  id="score"
                  type="number"
                  value={data.score}
                  onChange={(e) => setData('score', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.score} />
              </div>

              {/* Rating Dropdown */}
              <div className="grid gap-2">
                <Label htmlFor="rating">Rating</Label>
                <Select
                  value={data.rating}
                  onValueChange={(value) => setData('rating', value)}
                  disabled={processing}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select rating" />
                  </SelectTrigger>
                  <SelectContent>
                    {ratings.map((rating) => (
                      <SelectItem key={rating} value={rating}>
                        {rating}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <InputError message={errors.rating} />
              </div>

              {/* Remarks */}
              <div className="grid gap-2 md:col-span-2">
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

            <div className="flex gap-4 mt-2 justify-end">
              <div className="w-1/2 max-w-[120px]">
                <Button
                  type="submit"
                  className="rounded-full text-xs py-1.5 h-8 w-full"
                  disabled={processing || !data.year || !data.agency_name || !data.contact_email || !data.contact_phone || !data.score || !data.rating}
                >
                  {processing
                    ? (isEditing ? 'Updating...' : 'Creating...')
                    : (isEditing ? 'Update' : 'Create')}
                </Button>
              </div>
              <div className="w-1/2 max-w-[120px]">
                <Link href={route('oip-implementations.index')}>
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