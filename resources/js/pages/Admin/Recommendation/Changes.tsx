import React from 'react';
import { useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';

export default function Changes() {
    const { recommendation } = usePage().props as any;

    const { data, setData, put, processing, errors } = useForm({
        changes_implemented: recommendation.changes_implemented || '',
        systemic_changes: recommendation.systemic_changes || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('admin.recommendations.changes.update', recommendation.id));
    };

    return (
        <AppLayout>
            <div className="p-6 max-w-xl mx-auto">
                <h1 className="text-xl font-bold mb-4">Update Changes</h1>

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
                        <label className="block mb-1 font-medium">No of Changes Implemented</label>
                        <Textarea
                            value={data.changes_implemented}
                            onChange={(e) => setData('changes_implemented', e.target.value)}
                        />
                        {errors.changes_implemented && (
                            <div className="text-red-600 text-sm">{errors.changes_implemented}</div>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">Systemic Changes</label>
                        <Textarea
                            value={data.systemic_changes}
                            onChange={(e) => setData('systemic_changes', e.target.value)}
                        />
                        {errors.systemic_changes && (
                            <div className="text-red-600 text-sm">{errors.systemic_changes}</div>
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
