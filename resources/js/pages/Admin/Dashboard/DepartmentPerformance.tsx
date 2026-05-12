import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Department Performance',
        href: '/dashboard/department-performance',
    },
];

interface PerformanceData {
    sl_no: number | string;
    name: string;
    type: 'department' | 'division';
    implementation_status: number;
    status_class: string;
    total_kpis: number;
    achieved_kpis: number;
    department_id: number;
    division_id?: number;
}

interface DepartmentPerformanceProps {
    performanceData: PerformanceData[];
    totalDepartments: number;
    totalDivisions: number;
    averageImplementation: number;
}

export default function DepartmentPerformance({ 
    performanceData, 
    totalDepartments, 
    totalDivisions,
    averageImplementation 
}: DepartmentPerformanceProps) {
    const getStatusBadge = (percentage: number) => {
        let bgColor = 'bg-red-100 text-red-800';
        if (percentage >= 80) bgColor = 'bg-green-100 text-green-800';
        else if (percentage >= 60) bgColor = 'bg-yellow-100 text-yellow-800';
        else if (percentage >= 40) bgColor = 'bg-orange-100 text-orange-800';
        
        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${bgColor}`}>
                {percentage}%
            </span>
        );
    };

    const handleRowClick = (item: PerformanceData) => {
        if (item.type === 'department') {
            window.location.href = `/dashboard/department-performance/${item.department_id}`;
        } else if (item.type === 'division' && item.division_id) {
            window.location.href = `/dashboard/department-performance/${item.department_id}/division/${item.division_id}`;
        }
    };

    // Filter only department rows for summary
    const departmentRows = performanceData.filter(item => item.type === 'department');

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Department Performance Status" />
            <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold">Status of Performance by Department / Division</h1>
                        <p className="text-gray-600 mt-1">
                            Showing {totalDepartments} departments and {totalDivisions} divisions
                        </p>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg shadow p-4">
                        <h3 className="text-lg font-semibold text-gray-800">Total Departments</h3>
                        <p className="text-3xl font-bold text-blue-600">{totalDepartments}</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                        <h3 className="text-lg font-semibold text-gray-800">Total Divisions</h3>
                        <p className="text-3xl font-bold text-green-600">{totalDivisions}</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                        <h3 className="text-lg font-semibold text-gray-800">Average Implementation</h3>
                        <p className="text-3xl font-bold text-purple-600">
                            {averageImplementation}%
                        </p>
                    </div>
                </div>

                {/* Performance Table */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-800 text-white">
                            <tr>
                                <th className="px-6 py-3 text-left font-medium">SL No.</th>
                                <th className="px-6 py-3 text-left font-medium">Department / Departmental - Divisions</th>
                                <th className="px-6 py-3 text-center font-medium">Implementation Status</th>
                                <th className="px-6 py-3 text-center font-medium">KPIs Achieved</th>
                                <th className="px-6 py-3 text-center font-medium">Total KPIs</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {performanceData.map((item, index) => (
                                <tr 
                                    key={index} 
                                    className={`hover:bg-gray-50 cursor-pointer ${
                                        item.type === 'department' ? 'bg-gray-50 font-semibold' : 'bg-white'
                                    }`}
                                    onClick={() => handleRowClick(item)}
                                >
                                    <td className="px-6 py-4 text-center">{item.sl_no}</td>
                                    <td className="px-6 py-4">
                                        <div className={item.type === 'division' ? 'pl-4' : ''}>
                                            {item.name}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {getStatusBadge(item.implementation_status)}
                                    </td>
                                    <td className="px-6 py-4 text-center font-semibold">
                                        <span className={item.implementation_status >= 80 ? 'text-green-600' : 
                                                        item.implementation_status >= 60 ? 'text-yellow-600' : 
                                                        item.implementation_status >= 40 ? 'text-orange-600' : 'text-red-600'}>
                                            {item.achieved_kpis}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center text-gray-600">
                                        {item.total_kpis}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Legend */}
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h3 className="text-blue-800 font-semibold mb-2">Status Legend</h3>
                    <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center">
                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full mr-2">80-100%</span>
                            <span>Excellent</span>
                        </div>
                        <div className="flex items-center">
                            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full mr-2">60-79%</span>
                            <span>Good</span>
                        </div>
                        <div className="flex items-center">
                            <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full mr-2">40-59%</span>
                            <span>Fair</span>
                        </div>
                        <div className="flex items-center">
                            <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full mr-2">0-39%</span>
                            <span>Needs Improvement</span>
                        </div>
                    </div>
                </div>

                {/* Formula Explanation */}
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <h3 className="text-gray-800 font-semibold mb-2">Calculation Formula</h3>
                    <p className="text-sm text-gray-700">
                        Implementation Status = (Number of Achieved KPIs / Total Number of KPIs) × 100
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                        A KPI is considered "Achieved" when the latest update value meets or exceeds the target value.
                    </p>
                </div>
            </div>
        </AppLayout>
    );
}