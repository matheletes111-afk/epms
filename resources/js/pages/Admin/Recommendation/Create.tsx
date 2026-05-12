// resources/js/Pages/Admin/Recommendation/Create.tsx or Edit.tsx

import React from 'react';
import { useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        observation: '',
        recommendation: '',
        systemic_changes: '',
        changes_implementation_deadline: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.recommendations.store'));
    };

    return (
        <AppLayout>
            <div className="p-6 max-w-xl mx-auto">
                <h1 className="text-xl font-bold mb-4">Add Recommendation</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label>Observation</label>
                        <Input value={data.observation} onChange={e => setData('observation', e.target.value)} />
                        {errors.observation && <div className="text-red-600 text-sm">{errors.observation}</div>}
                    </div>
                    <div>
                        <label>Recommendation</label>
                        <Input value={data.recommendation} onChange={e => setData('recommendation', e.target.value)} />
                        {errors.recommendation && <div className="text-red-600 text-sm">{errors.recommendation}</div>}
                    </div>
                    <div>
                        <label>Systemic Changes</label>
                        <Input value={data.systemic_changes} onChange={e => setData('systemic_changes', e.target.value)} />
                        {errors.systemic_changes && <div className="text-red-600 text-sm">{errors.systemic_changes}</div>}
                    </div>
                    <div>
                        <label>Implementation Deadline</label>
                        <Input value={data.changes_implementation_deadline} onChange={e => setData('changes_implementation_deadline', e.target.value)} />
                        {errors.changes_implementation_deadline && <div className="text-red-600 text-sm">{errors.changes_implementation_deadline}</div>}
                    </div>
                    <Button type="submit" disabled={processing}>Submit</Button>
                </form>
            </div>
        </AppLayout>
    );
}
