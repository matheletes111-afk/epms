import React from 'react';
import { useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Edit() {
    const { recommendation } = usePage().props as any;

    const { data, setData, put, processing, errors } = useForm({
        observation: recommendation.observation || '',
        recommendation: recommendation.recommendation || '',
        systemic_changes: recommendation.systemic_changes || '',
        changes_implementation_deadline: recommendation.changes_implementation_deadline || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('admin.recommendations.update', recommendation.id));
    };

    return (
        <AppLayout>
            <div className="p-6 max-w-xl mx-auto">
                <h1 className="text-xl font-bold mb-4">Edit Recommendation</h1>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label>Observation</label>
                        <Input
                            value={data.observation}
                            onChange={(e) => setData('observation', e.target.value)}
                        />
                        {errors.observation && <div className="text-red-600 text-sm">{errors.observation}</div>}
                    </div>

                    <div>
                        <label>Recommendation</label>
                        <Input
                            value={data.recommendation}
                            onChange={(e) => setData('recommendation', e.target.value)}
                        />
                        {errors.recommendation && <div className="text-red-600 text-sm">{errors.recommendation}</div>}
                    </div>

                    <div>
                        <label>Systemic Changes</label>
                        <Input
                            value={data.systemic_changes}
                            onChange={(e) => setData('systemic_changes', e.target.value)}
                        />
                        {errors.systemic_changes && <div className="text-red-600 text-sm">{errors.systemic_changes}</div>}
                    </div>

                    <div>
                        <label>Implementation Deadline</label>
                        <Input
                            value={data.changes_implementation_deadline}
                            onChange={(e) => setData('changes_implementation_deadline', e.target.value)}
                        />
                        {errors.changes_implementation_deadline && (
                            <div className="text-red-600 text-sm">
                                {errors.changes_implementation_deadline}
                            </div>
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
