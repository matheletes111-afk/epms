import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import InputError from '@/components/input-error';

const breadcrumbs = [
  {
    title: 'Corruption Index Data Sources',
    href: '/corruption-index-data-sources',
  },
  {
    title: 'Form',
    href: '#',
  },
];

export default function CorruptionIndexDataSourcesForm({ dataSource }) {
  const { data, setData, post, put, processing, errors } = useForm({
    data_sources: dataSource?.data_sources || '',
    score: dataSource?.score || '',
    remarks: dataSource?.remarks || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (dataSource?.id) {
      put(route('corruption-index-data-sources.update', dataSource.id));
    } else {
      post(route('corruption-index-data-sources.store'));
    }
  };

  return (
    <AppLayout>
      <Head title={dataSource ? "Edit Data Source" : "Create Data Source"} />
      <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
        <div className="flex justify-end">
          <Link href={route('corruption-index-data-sources.index')} className='text-indigo-500 underline'>
            Back to Data Sources
          </Link>
        </div>
        <div className="border-sidebar-border/70 dark:border-sidebar-border relative min-h-[100vh] flex-2 overflow-hidden rounded-xl border md:min-h-min">
          <form className="flex flex-col gap-6 p-4" onSubmit={handleSubmit}>
            <div className="grid gap-6">
              {/* Data Sources */}
              <div className="grid gap-2">
                <Label htmlFor="data_sources">Data Source</Label>
                <Input
                  id="data_sources"
                  value={data.data_sources}
                  onChange={(e) => setData('data_sources', e.target.value)}
                />
                <InputError message={errors.data_sources} />
              </div>

              {/* Score */}
              <div className="grid gap-2">
                <Label htmlFor="score">Score</Label>
                <Input
                  id="score"
                  value={data.score}
                  onChange={(e) => setData('score', e.target.value)}
                />
                <InputError message={errors.score} />
              </div>

              {/* Remarks */}
              <div className="grid gap-2">
                <Label htmlFor="remarks">Remarks</Label>
                <Input
                  id="remarks"
                  value={data.remarks}
                  onChange={(e) => setData('remarks', e.target.value)}
                />
                <InputError message={errors.remarks} />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button type="submit" disabled={processing}>
                {processing ? 'Processing...' : (dataSource ? 'Update' : 'Create')}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}