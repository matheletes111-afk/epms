import React from 'react';
import { useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';

export default function Complaince() {
    const { recommendation } = usePage().props as any;

    const { data, setData, put, processing, errors } = useForm({
        complaince: recommendation.complaince || '',
        remarks: recommendation.remarks || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('admin.recommendations.complaince.update', recommendation.id));
    };

    return (
        <AppLayout>
            <div className="p-6 max-w-xl mx-auto">
                <h1 className="text-xl font-bold mb-4">Update Complaince</h1>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block mb-1 font-medium">Observation</label>
                        <Input
                            value={recommendation.observation}
                            disabled
                            className="bg-gray-100"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">Recommendation</label>
                        <Input
                            value={recommendation.recommendation}
                            disabled
                            className="bg-gray-100"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">Complaince</label>
                        <Textarea
                            value={data.complaince}
                            onChange={(e) => setData('complaince', e.target.value)}
                        />
                        {errors.complaince && (
                            <div className="text-red-600 text-sm">{errors.complaince}</div>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">Remarks</label>
                        <Textarea
                            value={data.remarks}
                            onChange={(e) => setData('remarks', e.target.value)}
                        />
                        {errors.remarks && (
                            <div className="text-red-600 text-sm">{errors.remarks}</div>
                        )}
                    </div>

                    <Button type="submit" disabled={processing}>
                        Update
                    </Button>
                </form>
            </div>
        </AppLayout>
    );
}
