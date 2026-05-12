import AppLayout from '@/layouts/app-layout';
import { Head, useForm, router, Link } from '@inertiajs/react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import InputError from '@/components/input-error';

interface Props {
  sessionId: number;
}

export default function ParticipantForm({ sessionId }: Props) {
  const { data, setData, post, processing, errors } = useForm({
    eid: '',
    cid: '',
    name: '',
    gender: '',
    position_level: '',
    position_title: '',
    email: '',
    mobile_no: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post(route('interactive-sessions.participants.store', sessionId));
  };

  return (
    <AppLayout>
      <Head title="Add Participant" />

      <div className="max-w-xl mx-auto p-6">
        <h1 className="text-xl font-bold mb-4">Add Participant</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            ['eid', 'EID'],
            ['cid', 'CID'],
            ['name', 'Name'],
            ['gender', 'Gender'],
            ['position_level', 'Position Level'],
            ['position_title', 'Position Title'],
            ['email', 'Email'],
            ['mobile_no', 'Mobile No.'],
          ].map(([field, label]) => (
            <div key={field} className="grid gap-1">
              <Label htmlFor={field}>{label}</Label>
              <Input
                id={field}
                value={data[field]}
                onChange={(e) => setData(field, e.target.value)}
                disabled={processing}
              />
              <InputError message={errors[field]} />
            </div>
          ))}

          <div className="flex gap-4 mt-4">
            <Button type="submit" disabled={processing}>
              {processing ? 'Saving...' : 'Save'}
            </Button>
            <Link href={route('interactive-sessions.participants.index', sessionId)}>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
