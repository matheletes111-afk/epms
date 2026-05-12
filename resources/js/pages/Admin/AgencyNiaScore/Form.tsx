import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import InputError from '@/components/input-error';

const breadcrumbs = [
  {
    title: 'Agency NIA Scores',
    href: '/agency-nia-scores',
  },
  {
    title: 'Form',
    href: '#',
  },
];

export default function AgencyNiaScoreForm({ score, fiscalYears }) {
  const { data, setData, post, put, processing, errors } = useForm({
    fiscal_year_id: score?.fiscal_year_id || '',
    agency_name: score?.agency_name || '',
    nia_score: score?.nia_score || '',
    level: score?.level || '',
  });

  const levels = [
    { value: 'good', label: 'Good' },
    { value: 'very_good', label: 'Very Good' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (score?.id) {
      put(route('agency-nia-scores.update', score.id));
    } else {
      post(route('agency-nia-scores.store'));
    }
  };

  return (
    <AppLayout>
      <Head title={score ? "Edit Agency NIA Score" : "Create Agency NIA Score"} />
      <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
        <div className="flex justify-end">
          <Link href={route('agency-nia-scores.index')} className='text-indigo-500 underline'>
            Back to Agency NIA Scores
          </Link>
        </div>
        <div className="border-sidebar-border/70 dark:border-sidebar-border relative min-h-[100vh] flex-2 overflow-hidden rounded-xl border md:min-h-min">
          <form className="flex flex-col gap-6 p-4" onSubmit={handleSubmit}>
            <div className="grid gap-6">
              {/* Fiscal Year Dropdown */}
              <div className="grid gap-2">
                <Label htmlFor="fiscal_year_id">Financial Year</Label>
                <Select
                  value={data.fiscal_year_id}
                  onValueChange={(value) => setData('fiscal_year_id', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Financial year" />
                  </SelectTrigger>
                  <SelectContent>
                    {fiscalYears.map((year) => (
                      <SelectItem key={year.fiscal_year_id} value={year.fiscal_year_id.toString()}>
                        {year.fiscal_year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <InputError message={errors.fiscal_year_id} />
              </div>

              {/* Agency Name */}
              <div className="grid gap-2">
                <Label htmlFor="agency_name">Agency Name</Label>
                <Input
                  id="agency_name"
                  value={data.agency_name}
                  onChange={(e) => setData('agency_name', e.target.value)}
                />
                <InputError message={errors.agency_name} />
              </div>

              {/* NIA Score */}
              <div className="grid gap-2">
                <Label htmlFor="nia_score">NIA Score</Label>
                <Input
                  id="nia_score"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={data.nia_score}
                  onChange={(e) => setData('nia_score', e.target.value)}
                />
                <InputError message={errors.nia_score} />
              </div>

              {/* Level Dropdown */}
              <div className="grid gap-2">
                <Label htmlFor="level">Level</Label>
                <Select
                  value={data.level}
                  onValueChange={(value) => setData('level', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select level" />
                  </SelectTrigger>
                  <SelectContent>
                    {levels.map((level) => (
                      <SelectItem key={level.value} value={level.value}>
                        {level.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <InputError message={errors.level} />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button type="submit" disabled={processing}>
                {processing ? 'Processing...' : (score ? 'Update' : 'Create')}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}