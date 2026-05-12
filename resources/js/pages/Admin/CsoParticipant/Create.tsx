import React from 'react';
import { useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        eid: '',
        cid: '',
        name: '',
        gender: '',
        email: '',
        phone: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.cso-participants.store'));
    };

    return (
        <AppLayout>
            <div className="max-w-2xl mx-auto p-6 bg-white shadow rounded">
                <h1 className="text-xl font-bold mb-4">Add CSO Participant</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <Label htmlFor="eid">EID</Label>
                        <Input id="eid" value={data.eid} onChange={(e) => setData('eid', e.target.value)} />
                        {errors.eid && <div className="text-red-500 text-sm">{errors.eid}</div>}
                    </div>
                    <div>
                        <Label htmlFor="cid">CID</Label>
                        <Input id="cid" value={data.cid} onChange={(e) => setData('cid', e.target.value)} />
                        {errors.cid && <div className="text-red-500 text-sm">{errors.cid}</div>}
                    </div>
                    <div>
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} />
                        {errors.name && <div className="text-red-500 text-sm">{errors.name}</div>}
                    </div>
                    <div>
                        <Label htmlFor="gender">Gender</Label>
                        <Select value={data.gender} onValueChange={(value) => setData('gender', value)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Gender" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="M">Male</SelectItem>
                                <SelectItem value="F">Female</SelectItem>
                                <SelectItem value="O">Other</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.gender && <div className="text-red-500 text-sm">{errors.gender}</div>}
                    </div>
                    <div>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} />
                        {errors.email && <div className="text-red-500 text-sm">{errors.email}</div>}
                    </div>
                    <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" value={data.phone} onChange={(e) => setData('phone', e.target.value)} />
                        {errors.phone && <div className="text-red-500 text-sm">{errors.phone}</div>}
                    </div>
                    <Button type="submit" disabled={processing}>Save</Button>
                </form>
            </div>
        </AppLayout>
    );
}
