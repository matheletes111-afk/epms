import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Input } from '@/components/ui/input';

import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import InputError from '@/components/input-error';

interface Scale {
    performance_status_scale_id?: number;
    start_value?: string;
    end_value?: string;
    scale_rating?: string;
    remarks?: string;
}

export default function PerformanceStatusScaleForm({ authUserId, scale }: { authUserId: number; scale: Scale | null }) {
    const { data, setData, post, put, processing, errors } = useForm({
        start_value: scale?.start_value || '',
        end_value: scale?.end_value || '',
        scale_rating: scale?.scale_rating || '',
        remarks: scale?.remarks || '',
        created_by: authUserId
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (scale?.performance_status_scale_id) {
            put(route('performance-status-scales.update', scale.performance_status_scale_id));
        } else {
            post(route('performance-status-scales.store'));
        }
    };

    return (
        <AppLayout>
  <Head title={scale ? "Edit Performance Status Scale" : "Create Performance Status Scale"} />
  <div className="p-4 sm:p-6 md:p-10">
   

    <div className="max-w-2xl mx-auto bg-white shadow-md rounded-2xl p-6 sm:p-8 space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Start Value */}
        <div className="space-y-2">
          <Label htmlFor="start_value">Start Value</Label>
          <Input
            id="start_value"
            value={data.start_value}
            onChange={(e) => setData('start_value', e.target.value)}
            disabled={processing}
            placeholder="Enter start value"
          />
          <InputError message={errors.start_value} />
        </div>

        {/* End Value */}
        <div className="space-y-2">
          <Label htmlFor="end_value">End Value</Label>
          <Input
            id="end_value"
            value={data.end_value}
            onChange={(e) => setData('end_value', e.target.value)}
            disabled={processing}
            placeholder="Enter end value"
          />
          <InputError message={errors.end_value} />
        </div>

        {/* Scale Rating */}
        <div className="space-y-2">
          <Label htmlFor="scale_rating">Scale Rating</Label>
          <Input
            id="scale_rating"
            value={data.scale_rating}
            onChange={(e) => setData('scale_rating', e.target.value)}
            disabled={processing}
            placeholder="Enter rating"
          />
          <InputError message={errors.scale_rating} />
        </div>

        {/* Remarks */}
        <div className="space-y-2">
          <Label htmlFor="remarks">Remarks</Label>
          <textarea
            id="remarks"
            className="flex h-24 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            value={data.remarks}
            onChange={(e) => setData('remarks', e.target.value)}
            placeholder="Enter remarks"
            disabled={processing}
          />
          <InputError message={errors.remarks} />
        </div>

        {/* Submit & Cancel Buttons */}
        <div className="flex gap-4 mt-2">
          <div className="w-1/2">
            <Button
              type="submit"
              className="rounded-full text-xs py-1.5 h-8 w-full"
              disabled={processing || !data.start_value || !data.end_value || !data.scale_rating}
            >
              {processing ? 'Processing...' : scale ? 'Update Scale' : 'Create Scale'}
            </Button>
          </div>
          <div className="w-1/2">
            <Link href={route('performance-status-scales.index')}>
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