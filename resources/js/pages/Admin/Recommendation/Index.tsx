// resources/js/Pages/Admin/Recommendation/Index.tsx

import React from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';

export default function Index() {
    const { recommendations, flash } = usePage().props as any;

    const handleDelete = (id: number) => {
        if (confirm('Are you sure?')) {
            router.delete(route('admin.recommendations.destroy', id));
        }
    };

    return (
        <AppLayout>
            <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-xl font-bold">Recommendations</h1>
                    <Link href={route('admin.recommendations.create')}>
                        <Button>Add</Button>
                    </Link>
                </div>

                {flash?.success && (
                    <div className="mb-4 text-green-600">{flash.success}</div>
                )}

                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-left border-b">
                            <th>Observation</th>
                            <th>Recommendation</th>
                            <th>Systemic Changes</th>
                            <th>Deadline</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recommendations.map((rec: any) => (
                            <tr key={rec.id} className="border-b">
                                <td>{rec.observation}</td>
                                <td>{rec.recommendation}</td>
                                <td>{rec.systemic_changes}</td>
                                <td>{rec.changes_implementation_deadline}</td>
                                <td className="flex gap-2 py-2">
    <Link href={route('admin.recommendations.edit', rec.id)}>
        <Button size="sm">Edit</Button>
    </Link>

    <Link href={route('admin.recommendations.complaince.form', rec.id)}>
        <Button size="sm" variant="secondary">Complaince</Button>
    </Link>

    <Button
        size="sm"
        variant="destructive"
        onClick={() => handleDelete(rec.id)}
    >
        Delete
    </Button>
</td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}
