import React from 'react';
import { useForm } from '@inertiajs/react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface Props {
    sessionId: number;
}

export default function ParticipantForm({ sessionId }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        eid: '',
        cid: '',
        name: '',
        gender: '',
        position_level: '',
        position_title: '',
        email: '',
        mobile_no: '',
        thematic_session_id: sessionId,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('thematic-sessions.participants.store', sessionId), {
            onSuccess: () => reset(),
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input placeholder="EID" value={data.eid} onChange={e => setData('eid', e.target.value)} />
            <Input placeholder="CID" value={data.cid} onChange={e => setData('cid', e.target.value)} />
            <Input placeholder="Name" value={data.name} onChange={e => setData('name', e.target.value)} />
            <Input placeholder="Gender" value={data.gender} onChange={e => setData('gender', e.target.value)} />
            <Input placeholder="Position Level" value={data.position_level} onChange={e => setData('position_level', e.target.value)} />
            <Input placeholder="Position Title" value={data.position_title} onChange={e => setData('position_title', e.target.value)} />
            <Input placeholder="Email" type="email" value={data.email} onChange={e => setData('email', e.target.value)} />
            <Input placeholder="Mobile No" value={data.mobile_no} onChange={e => setData('mobile_no', e.target.value)} />

            <Button type="submit" disabled={processing}>Save Participant</Button>
        </form>
    );
}
