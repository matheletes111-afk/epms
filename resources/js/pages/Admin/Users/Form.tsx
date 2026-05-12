"use client";

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useEffect, useState } from 'react';
import axios from 'axios';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create User',
        href: '/users/create',
    },
];

export default function UserForm({ authUserId, user, roles, designations, departments, divisions }) {
    const [filteredDivisions, setFilteredDivisions] = useState(divisions || []);
    const [isLoadingDivisions, setIsLoadingDivisions] = useState(false);

    const { data, setData, post, put, processing, errors } = useForm({
        name: user?.name || '',
        email: user?.email || '',
        password: '',
        password_confirmation: '',
        citizenship_id_no: user?.citizenship_id_no || '',
        eid_no: user?.eid_no || '',
        role_id: user?.role_id || '',
        designation_id: user?.designation_id || '',
        department_id: user?.department_id || '',
        division_id: user?.division_id || '',
        created_by: authUserId
    });

    useEffect(() => {
        const fetchDivisions = async () => {
            if (!data.department_id) {
                setFilteredDivisions([]);
                setData('division_id', '');
                return;
            }

            setIsLoadingDivisions(true);
            try {
                const response = await axios.get(route('divisions.by-department', {
                    departmentId: data.department_id
                }));

                if (response.data.success) {
                    setFilteredDivisions(response.data.data);
                } else {
                    console.error('Error fetching divisions:', response.data.message);
                    setFilteredDivisions([]);
                }
            } catch (error) {
                console.error('Error fetching divisions:', error);
                setFilteredDivisions([]);
            } finally {
                setIsLoadingDivisions(false);
            }
        };

        fetchDivisions();
    }, [data.department_id]);

    // Reset division_id when department changes
    useEffect(() => {
        if (data.department_id) {
            setData('division_id', '');
        }
    }, [data.department_id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (user && user.id) {
            put(route('users.update', { user: user.id }), {
                ...data,
            });
        } else {
            post(route('users.store'), data);
        }
    };

    return (
        <AppLayout>
            <Head title={user ? "Edit User" : "Create User"} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="p-4 rounded-xl flex justify-center">
                    <form className="flex flex-col gap-6 w-full max-w-md" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    required
                                    maxLength={255}
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Enter full name"
                                    disabled={processing}
                                />
                                <InputError message={errors.name} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="Enter email address"
                                    disabled={processing}
                                />
                                <InputError message={errors.email} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="password">
                                    {user ? "New Password" : "Password"}
                                </Label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder={user ? "Leave blank to keep current password" : "Enter password"}
                                    disabled={processing}
                                />
                                <InputError message={errors.password} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="password_confirmation">
                                    {user ? "Confirm New Password" : "Confirm Password"}
                                </Label>
                                <Input
                                    id="password_confirmation"
                                    type="password"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    placeholder="Confirm password"
                                    disabled={processing}
                                />
                                <InputError message={errors.password_confirmation} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="citizenship_id_no">Citizenship ID No.</Label>
                                <Input
                                    id="citizenship_id_no"
                                    type="text"
                                    value={data.citizenship_id_no}
                                    onChange={(e) => setData('citizenship_id_no', e.target.value)}
                                    placeholder="Enter citizenship ID number"
                                    disabled={processing}
                                    maxLength={50}
                                />
                                <InputError message={errors.citizenship_id_no} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="eid_no">Employee ID No.</Label>
                                <Input
                                    id="eid_no"
                                    type="text"
                                    value={data.eid_no}
                                    onChange={(e) => setData('eid_no', e.target.value)}
                                    placeholder="Enter employee ID number"
                                    disabled={processing}
                                    maxLength={50}
                                />
                                <InputError message={errors.eid_no} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="role_id">Role</Label>
                                <Select
                                    value={data.role_id?.toString()}
                                    onValueChange={(value) => setData('role_id', Number(value))}
                                    disabled={processing}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a role">
                                            {data.role_id
                                                ? roles.find(r => r.role_id.toString() === data.role_id?.toString())?.role_name
                                                : "Select a role"}
                                        </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                        {roles.map((role) => (
                                            <SelectItem
                                                key={role.role_id}
                                                value={role.role_id.toString()}
                                            >
                                                {role.role_name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.role_id} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="designation_id">Designation</Label>
                                <Select
                                    value={data.designation_id?.toString() || ""}
                                    onValueChange={(value) => setData('designation_id', value ? Number(value) : null)}
                                    disabled={processing}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a designation">
                                            {data.designation_id
                                                ? designations.find(d => d.designation_id.toString() === data.designation_id?.toString())?.designation_name
                                                : "Select a designation"}
                                        </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                        {designations.map((designation) => (
                                            <SelectItem
                                                key={designation.designation_id}
                                                value={designation.designation_id.toString()}
                                            >
                                                {designation.designation_name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.designation_id} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="department_id">Department</Label>
                                <Select
                                    value={data.department_id?.toString() || ""}
                                    onValueChange={(value) => setData('department_id', value ? Number(value) : null)}
                                    disabled={processing}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a department">
                                            {data.department_id
                                                ? departments.find(d => d.department_id.toString() === data.department_id?.toString())?.department_name
                                                : "Select a department"}
                                        </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                        {departments.map((department) => (
                                            <SelectItem
                                                key={department.department_id}
                                                value={department.department_id.toString()}
                                            >
                                                {department.department_name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.department_id} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="division_id">Division</Label>
                                <Select
                                    value={data.division_id?.toString() || ""}
                                    onValueChange={(value) => setData('division_id', value ? Number(value) : null)}
                                    disabled={processing || isLoadingDivisions || !data.department_id}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder={
                                            isLoadingDivisions 
                                                ? "Loading divisions..." 
                                                : !data.department_id 
                                                    ? "Select a department first" 
                                                    : "Select a division"
                                        }>
                                            {data.division_id
                                                ? filteredDivisions.find(d => d.division_id.toString() === data.division_id?.toString())?.division_name
                                                : "Select a division"}
                                        </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                        {filteredDivisions.map((division) => (
                                            <SelectItem
                                                key={division.division_id}
                                                value={division.division_id.toString()}
                                            >
                                                {division.division_name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.division_id} />
                            </div>
                            <div className="flex gap-4 mt-2">
                                <div className="w-1/2">
                                    <Button
                                        type="submit"
                                        className="rounded-full text-xs py-1.5 h-8 w-full"
                                        disabled={processing}
                                    >
                                        {processing ? (
                                            user ? 'Updating...' : 'Creating...'
                                        ) : (
                                            user ? 'Update User' : 'Create User'
                                        )}
                                    </Button>
                                </div>
                                <div className="w-1/2">
                                    <Link href={route('users.index')}>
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
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
} 