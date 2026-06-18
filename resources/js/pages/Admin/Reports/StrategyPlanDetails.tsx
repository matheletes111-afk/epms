import { useState, useEffect, useMemo } from 'react';
import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Label } from '@/components/ui/label';
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import axios from 'axios';
import Objectives from '../Objectives';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';


const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Strategy Plan Report', href: '/settings/appearance' },
];

interface StrategyUpdateProps {
    fiveYearPlans: any[];
    departments?: any[];
}

export default function StrategyUpdate({ fiveYearPlans, departments = [] }: StrategyUpdateProps) {
    const [selectedPlanId, setSelectedPlanId] = useState(fiveYearPlans.length > 0 ? fiveYearPlans[0].five_year_plan_id : "");
    const [selectedDepartmentId, setSelectedDepartmentId] = useState('');
    const [selectedDivisionId, setSelectedDivisionId] = useState('');
    const [filteredDivisions, setFilteredDivisions] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState({
        divisions: false,
        data: false,
    });
    const [filteredData, setFilteredData] = useState(fiveYearPlans);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(prev => ({ ...prev, data: true }));
            try {
                const params = new URLSearchParams();
                if (selectedPlanId) params.append('fiveyearplan', selectedPlanId);
                if (selectedDepartmentId) params.append('department_id', selectedDepartmentId);
                if (selectedDivisionId) params.append('division_id', selectedDivisionId);
                console.log('Fetching data with params:', params.toString());


                const response = await axios.get(route('admin.reports.strategy-plan') + `?${params.toString()}`);
                setFilteredData(response.data.fiveYearPlans);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setIsLoading(prev => ({ ...prev, data: false }));
            }
        };

        fetchData();
    }, [selectedPlanId, selectedDepartmentId, selectedDivisionId]);

    const selectedPlan = filteredData.find(plan => plan.five_year_plan_id == selectedPlanId);

    const statusClasses = {
        1: 'bg-green-50 border-l-4 border-green-500', // Achieved
        2: 'bg-yellow-50 border-l-4 border-yellow-500', // On Track
        3: 'bg-red-50 border-l-4 border-red-500', // At Risk
    };

    const statusColors = {
        atRisk: '#f87171',     // red
        onTrack: '#facc15',    // yellow
        achieved: '#4ade80',   // green
    };

    const kpiStatusData = useMemo(() => {
        let counts = {
            atRisk: 0,
            onTrack: 0,
            achieved: 0,
        };

        selectedPlan?.objectives?.forEach((objective) => {
            objective.key_results?.forEach((kr) => {
                kr.kpis?.forEach((kpi) => {
                    const status = kpi.strategy_update?.[0]?.achieved_value ?? 0;

                    if (status <= 3 && status > 0) {
                        counts.atRisk++;
                    } else if (status == 4) {
                        counts.onTrack++;
                    } else if (status == 5) {
                        counts.achieved++;
                    }
                });
            });
        });

        return [
            { name: 'At Risk', value: counts.atRisk, key: 'atRisk' },
            { name: 'On Track', value: counts.onTrack, key: 'onTrack' },
            { name: 'Achieved', value: counts.achieved, key: 'achieved' },
        ];
    }, [selectedPlan]);

    // Custom label renderer to show "Label: XX%"
    const renderCustomizedLabel = ({
        cx, cy, midAngle, outerRadius, percent, index, name, value
    }) => {
        if (value === 0) return null; // Skip zero values

        const RADIAN = Math.PI / 180;
        const radius = outerRadius + 30; // Increased radius for spacing
        const x = cx + radius * Math.cos(-midAngle * RADIAN);
        const y = cy + radius * Math.sin(-midAngle * RADIAN);

        return (
            <text
                x={x}
                y={y}
                fill="#000"
                fontSize={12}
                textAnchor={x > cx ? 'start' : 'end'}
                dominantBaseline="central"
            >
                {`${name}: ${(percent * 100).toFixed(1)}%`}
            </text>
        );
    };


    // Optional custom tooltip (if you want more detail on hover)
    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            const { name, value } = payload[0];
            const total = payload.reduce((sum, entry) => sum + entry.value, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return (
                <div className="bg-white p-2 border border-gray-300 rounded shadow text-sm">
                    <strong>{name}</strong>
                    <div>{value} ({percentage}%)</div>
                </div>
            );
        }
        return null;
    };

    const handleDepartmentChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const departmentId = e.target.value;
        setSelectedDepartmentId(departmentId);
        setSelectedDivisionId('');

        if (departmentId) {
            await fetchDivisions(departmentId);
        } else {
            setFilteredDivisions([]);
        }
    };

    const fetchDivisions = async (departmentId: string) => {
        setIsLoading((prev) => ({ ...prev, divisions: true }));
        try {
            const response = await axios.get(route('divisions.by-department', { departmentId }));
            setFilteredDivisions(response.data.data || []);
        } catch (error) {
            console.error('Error fetching divisions:', error);
            setFilteredDivisions([]);
        } finally {
            setIsLoading((prev) => ({ ...prev, divisions: false }));
        }
    };

    const handleDivisionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedDivisionId(e.target.value);
    };

    const truncateText = (text: string, maxWords: number) => {
        if (!text) return '';

        const words = text.split(' ');
        if (words.length <= maxWords) {
            return text;
        }

        const chunks = [];
        for (let i = 0; i < words.length; i += maxWords) {
            chunks.push(words.slice(i, i + maxWords).join(' '));
        }

        return chunks.map((chunk, index) => (
            <React.Fragment key={index}>
                {chunk}
                {index < chunks.length - 1 && <br />}
            </React.Fragment>
        ));
    };

    console.log('Filtered Data:', selectedPlan);


    return (
        <AppLayout>
            <Head title="Strategy Plan Report" />

            <div className="space-y-6">
                {/* Plan and Department Selection */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-lg font-semibold mb-4">Strategy Plan Report</h2>

                    {/* Two-column layout: filters (left), chart (right) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Left Column: Filters */}
                        <div className="space-y-4">

                            {/* Five-Year Plan Selector */}
                            <div className="space-y-2">
                                <Label className="font-medium text-gray-700">Five Year Plan</Label>
                                <select
                                    id="fiveYearPlan"
                                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    value={selectedPlanId}
                                    onChange={(e) => setSelectedPlanId(e.target.value)}
                                >
                                    {fiveYearPlans.map((plan) => (
                                        <option key={plan.five_year_plan_id} value={plan.five_year_plan_id}>
                                            {plan.five_year_plan_name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Department Selector */}
                            <div className="space-y-2">
                                <Label className="font-medium text-gray-700">Department</Label>
                                <select
                                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    value={selectedDepartmentId}
                                    onChange={handleDepartmentChange}
                                >
                                    <option value="">All Departments</option>
                                    {departments.map((dept) => (
                                        <option key={dept.department_id} value={dept.department_id}>
                                            {dept.department_name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Division Selector */}
                            {selectedDepartmentId && (
                                <div className="space-y-2">
                                    <Label className="font-medium text-gray-700">Division</Label>
                                    {isLoading.divisions ? (
                                        <Skeleton className="h-10 w-full rounded-md" />
                                    ) : (
                                        <select
                                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            value={selectedDivisionId}
                                            onChange={handleDivisionChange}
                                        >
                                            <option value="">All Divisions</option>
                                            {filteredDivisions.map((div) => (
                                                <option key={div.division_id} value={div.division_id}>
                                                    {div.division_name}
                                                </option>
                                            ))}
                                        </select>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Right Column: Pie Chart */}
                        <div className="flex items-center justify-center">
                            <ResponsiveContainer width="100%" height={320}>
                                <PieChart>
                                    <Pie
                                        data={kpiStatusData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={100}
                                        labelLine={false}
                                        label={renderCustomizedLabel}
                                    >
                                        {kpiStatusData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={statusColors[entry.key]} />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend verticalAlign="bottom" height={36} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                    </div>
                </div>


                {/* KPI Table */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="p-4 border-b">
                        <h2 className="text-lg font-semibold">Key Performance Indicators</h2>
                        {selectedPlan && (
                            <p className="text-sm text-gray-500 mt-1">
                                Showing data for: {selectedPlan.five_year_plan_name}
                            </p>
                        )}
                    </div>

                  <div className="flex justify-end gap-4 mt-4">
                    <Button
                        onClick={() => {
                            const params = new URLSearchParams();
                            if (selectedPlanId) params.append('fiveyearplan', selectedPlanId);
                            if (selectedDepartmentId) params.append('department_id', selectedDepartmentId);
                            if (selectedDivisionId) params.append('division_id', selectedDivisionId);

                            const url = `/admin/reports/strategy-plan-with-pie/excel?${params.toString()}`;
                            window.open(url, '_blank');
                        }}
                        className="bg-green-600 text-white hover:bg-green-700"
                    >
                        Download Excel
                    </Button>

                    <Button
                        onClick={() => {
                            const params = new URLSearchParams();
                            if (selectedPlanId) params.append('fiveyearplan', selectedPlanId);
                            if (selectedDepartmentId) params.append('department_id', selectedDepartmentId);
                            if (selectedDivisionId) params.append('division_id', selectedDivisionId);

                            const url = `/admin/reports/strategy-plan-with-pie/pdf?${params.toString()}`;
                            window.open(url, '_blank');
                        }}
                        className="bg-blue-600 text-white hover:bg-blue-700"
                    >
                        Download PDF
                    </Button>
                </div>



                    <div className="overflow-x-auto">
                        <Table className="min-w-full">
                            <TableHeader className="bg-gray-50">
                                <TableRow>
                                    <TableHead className="font-medium text-gray-700">Objective</TableHead>
                                    <TableHead className="font-medium text-gray-700">Key Results</TableHead>
                                    <TableHead className="font-medium text-gray-700">KPI</TableHead>
                                    <TableHead className="font-medium text-gray-700 w-[200px] min-w-[200px] max-w-[200px] whitespace-normal">Responsible Department</TableHead>
                                    <TableHead className="font-medium text-gray-700">Performance Standard</TableHead>
                                    <TableHead className="font-medium text-gray-700">Achievement</TableHead>
                                    <TableHead className="font-medium text-gray-700">Remarks</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {selectedPlan && selectedPlan.objectives?.length > 0 ? (
                                    selectedPlan.objectives.map((objective) => (
                                        <React.Fragment key={objective.id}>
                                            {objective.key_results?.flatMap((kr) => {
                                                let deptIds: string[] = [];
                                                try {
                                                    deptIds = JSON.parse(kr.responsible_department || '[]');
                                                } catch (e) {
                                                    deptIds = [];
                                                }

                                                // Filter based on selected department (if one is selected)
                                                if (selectedDepartmentId && !deptIds.includes(selectedDepartmentId)) {
                                                    return []; // skip this KPI row
                                                }

                                                return kr.kpis?.map((kpi, kpiIndex) => {
                                                    const achievedStatus = kpi.strategy_update?.[0]?.achieved_status || 0;
                                                    return (
                                                        <TableRow
                                                            key={`${objective.id}-${kr.id}-${kpiIndex}`}
                                                            className={`${statusClasses[achievedStatus] || ''} hover:bg-gray-50`}
                                                        >
                                                            <TableCell className="py-3">
                                                                <div className="font-medium text-gray-800">
                                                                    {truncateText(objective.objective, 3)}
                                                                </div>
                                                            </TableCell>
                                                            <TableCell className="py-3">
                                                                <div className="text-gray-700">
                                                                    {truncateText(kr.key_result, 3)}
                                                                </div>
                                                            </TableCell>
                                                            <TableCell className="py-3">
                                                                <div className="text-gray-700">
                                                                    {truncateText(kpi.kpi, 3)}
                                                                </div>
                                                            </TableCell>
                                                            <TableCell className="py-3 w-[200px] min-w-[200px] max-w-[200px]">
                                                                <div className="text-gray-700 whitespace-normal break-words">
                                                                    {deptIds
                                                                        .map(id => departments.find(d => d.department_id === id)?.department_name || `Unknown(${id})`)
                                                                        .join(', ') || 'N/A'}
                                                                </div>
                                                            </TableCell>


                                                            <TableCell className="py-3">
                                                                <div className="text-gray-700">
                                                                    <span className="font-medium">Baseline:</span> {kpi.baseline || 'N/A'} |
                                                                    <span className="font-medium">Target:</span> {kpi.target || 'N/A'}
                                                                </div>
                                                            </TableCell>

                                                            <TableCell className="py-3">
                                                                <div className="text-gray-700">
                                                                    {truncateText(kpi.strategy_update?.[0]?.achieved_value || '', 3)}
                                                                </div>
                                                            </TableCell>
                                                            <TableCell className="py-3">
                                                                <div className="text-gray-700">
                                                                    {truncateText(kpi.strategy_update?.[0]?.update_remarks || '', 3)}
                                                                </div>
                                                            </TableCell>
                                                        </TableRow>
                                                    );
                                                });
                                            })}

                                        </React.Fragment>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={5} className="py-6 text-center text-gray-500">
                                            No objectives found for this plan
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}