import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Layout, ChevronLeft, Save } from "lucide-react";

export default function MenuForm({ authUserId, menu }: { authUserId: number, menu: { menu_id?: number, menu_label?: string } | null }) {
    const { data, setData, post, put, processing, errors } = useForm({
        menu_label: menu?.menu_label || '',
        created_by: authUserId
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (menu && menu.menu_id) {
            put(route('menus.update', { menu: menu.menu_id }));
        } else {
            post(route('menus.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={menu ? "Edit Menu" : "Create Menu"} />

            <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-100 rounded-lg">
                            <Layout className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                {menu ? "Edit Module Menu" : "Create New Module"}
                            </h1>
                            <p className="text-sm text-gray-500">
                                Define the primary label for this system navigation module.
                            </p>
                        </div>
                    </div>
                    <Link
                        href={route('menus.index')}
                        className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4 mr-1" />
                        Back to list
                    </Link>
                </div>

                <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
                    <form className="p-8 space-y-8" onSubmit={handleSubmit}>
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="menu_label" className="text-sm font-bold text-gray-700">Module Label</Label>
                                <Input
                                    id="menu_label"
                                    type="text"
                                    required
                                    maxLength={100}
                                    value={data.menu_label}
                                    onChange={(e) => setData('menu_label', e.target.value)}
                                    placeholder="e.g. Dashboard, Project Management, Settings"
                                    className="h-11 border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                    disabled={processing}
                                />
                                <InputError message={errors.menu_label} />
                            </div>
                        </div>

                        <div className="pt-6 border-t border-gray-100 flex items-center justify-end gap-4">
                            <Link
                                href={route('menus.index')}
                                className="px-6 py-2.5 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-all"
                            >
                                Cancel
                            </Link>
                            <Button
                                type="submit"
                                disabled={processing || !data.menu_label}
                                className="px-8 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition-all flex items-center gap-2"
                            >
                                <Save className="w-4 h-4" />
                                {processing ? 'Processing...' : (menu ? 'Update Module' : 'Create Module')}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
