import React from 'react';
import { useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        cid: '',
        name: '',
        gender: '',
        grade: '',
        member_since: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.club-members-participants.store'));
    };

    return (
        <AppLayout>
            <div className="p-6 max-w-3xl mx-auto">
                <h1 className="text-xl font-bold mb-4">Add Club Member Participant</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="cid">CID</Label>
                            <Input id="cid" value={data.cid} onChange={e => setData('cid', e.target.value)} />
                            {errors.cid && <div className="text-red-500 text-sm">{errors.cid}</div>}
                        </div>
                        <div>
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" value={data.name} onChange={e => setData('name', e.target.value)} />
                            {errors.name && <div className="text-red-500 text-sm">{errors.name}</div>}
                        </div>
                        <div>
                            <Label>Gender</Label>
                            <Select value={data.gender} onValueChange={value => setData('gender', value)}>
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
                            <Label htmlFor="grade">Grade</Label>
                            <Input id="grade" value={data.grade} onChange={e => setData('grade', e.target.value)} />
                            {errors.grade && <div className="text-red-500 text-sm">{errors.grade}</div>}
                        </div>
                        <div>
                            <Label htmlFor="member_since">Member Since</Label>
                            <Input type="date" id="member_since" value={data.member_since} onChange={e => setData('member_since', e.target.value)} />
                            {errors.member_since && <div className="text-red-500 text-sm">{errors.member_since}</div>}
                        </div>
                    </div>
                    <Button type="submit" disabled={processing}>
                        {processing ? 'Saving...' : 'Save'}
                    </Button>
                </form>
            </div>
        </AppLayout>
    );
}
