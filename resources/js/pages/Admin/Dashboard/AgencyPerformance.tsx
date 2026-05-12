import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Agency Performance',
        href: '/dashboard/agency-performance',
    },
];

interface AgencyPerformanceProps {
    type: 'strategy' | 'performance';
    objectiveStatusCount: {
        achieved: number;
        on_track: number;
        at_risk: number;
    };
    keyResultStatusCount: {
        achieved: number;
        on_track: number;
        at_risk: number;
    };
    kpiStatusCount: {
        achieved: number;
        on_track: number;
        at_risk: number;
        not_achieved: number;
    };
}

export default function AgencyPerformance({ 
    type = 'strategy',
    objectiveStatusCount, 
    keyResultStatusCount, 
    kpiStatusCount 
}: AgencyPerformanceProps) {
    const [selectedType, setSelectedType] = useState<'strategy' | 'performance'>(type);

    const getStatusClass = (status: string) => {
        switch (status) {
            case 'achieved':
                return 'text-green-600 font-bold';
            case 'on_track':
                return 'text-yellow-600 font-bold';
            case 'at_risk':
                return 'text-red-600 font-bold';
            case 'not_achieved':
                return 'text-gray-600';
            default:
                return '';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'achieved':
                return 'Achieved';
            case 'on_track':
                return 'On Track';
            case 'at_risk':
                return 'At Risk';
            case 'not_achieved':
                return 'Not Achieved';
            default:
                return status;
        }
    };

    const handleTypeChange = (newType: 'strategy' | 'performance') => {
        setSelectedType(newType);
        // You can add navigation logic here to switch between strategy and performance views
        if (newType === 'strategy') {
            window.location.href = '/dashboard/agency-performance/strategy';
        } else {
            window.location.href = '/dashboard/agency-performance/performance';
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Agency Performance Status" />
            <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Overall Agency's Performance Status</h1>
                    <div className="flex items-center space-x-4">
                        <span className="text-sm font-medium">View Type:</span>
                        <select 
                            value={selectedType}
                            onChange={(e) => handleTypeChange(e.target.value as 'strategy' | 'performance')}
                            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="strategy">Strategy Objectives</option>
                            <option value="performance">Performance Objectives</option>
                        </select>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-800 text-white">
                            <tr>
                                <th className="px-6 py-3 text-left font-medium"></th>
                                <th className="px-6 py-3 text-center font-medium">Achieved</th>
                                <th className="px-6 py-3 text-center font-medium">On Track</th>
                                <th className="px-6 py-3 text-center font-medium">At Risk</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            <tr className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium">No. of Objectives</td>
                                <td className={`px-6 py-4 text-center ${getStatusClass('achieved')}`}>
                                    {objectiveStatusCount.achieved}
                                </td>
                                <td className={`px-6 py-4 text-center ${getStatusClass('on_track')}`}>
                                    {objectiveStatusCount.on_track}
                                </td>
                                <td className={`px-6 py-4 text-center ${getStatusClass('at_risk')}`}>
                                    {objectiveStatusCount.at_risk}
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium">No of Key Results</td>
                                <td className={`px-6 py-4 text-center ${getStatusClass('achieved')}`}>
                                    {keyResultStatusCount.achieved}
                                </td>
                                <td className={`px-6 py-4 text-center ${getStatusClass('on_track')}`}>
                                    {keyResultStatusCount.on_track}
                                </td>
                                <td className={`px-6 py-4 text-center ${getStatusClass('at_risk')}`}>
                                    {keyResultStatusCount.at_risk}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* KPI Status Table */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-800 text-white">
                            <tr>
                                <th className="px-6 py-3 text-left font-medium">Key Performance Indicators</th>
                                <th className="px-6 py-3 text-center font-medium">Achieved</th>
                                <th className="px-6 py-3 text-center font-medium">On Track</th>
                                <th className="px-6 py-3 text-center font-medium">At Risk</th>
                                <th className="px-6 py-3 text-center font-medium">Not Achieved</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            <tr className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium">No of Key Performance Indicators</td>
                                <td className={`px-6 py-4 text-center ${getStatusClass('achieved')}`}>
                                    {kpiStatusCount.achieved}
                                </td>
                                <td className={`px-6 py-4 text-center ${getStatusClass('on_track')}`}>
                                    {kpiStatusCount.on_track}
                                </td>
                                <td className={`px-6 py-4 text-center ${getStatusClass('at_risk')}`}>
                                    {kpiStatusCount.at_risk}
                                </td>
                                <td className={`px-6 py-4 text-center ${getStatusClass('not_achieved')}`}>
                                    {kpiStatusCount.not_achieved}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Performance Summary */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-xl font-semibold mb-4">Performance Summary</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                            <h3 className="text-green-800 font-semibold">Achieved</h3>
                            <p className="text-2xl font-bold text-green-600">
                                {objectiveStatusCount.achieved} Objectives
                            </p>
                            <p className="text-sm text-green-700">
                                {keyResultStatusCount.achieved} Key Results • {kpiStatusCount.achieved} KPIs
                            </p>
                        </div>
                        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                            <h3 className="text-yellow-800 font-semibold">On Track</h3>
                            <p className="text-2xl font-bold text-yellow-600">
                                {objectiveStatusCount.on_track} Objectives
                            </p>
                            <p className="text-sm text-yellow-700">
                                {keyResultStatusCount.on_track} Key Results • {kpiStatusCount.on_track} KPIs
                            </p>
                        </div>
                        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                            <h3 className="text-red-800 font-semibold">At Risk</h3>
                            <p className="text-2xl font-bold text-red-600">
                                {objectiveStatusCount.at_risk} Objectives
                            </p>
                            <p className="text-sm text-red-700">
                                {keyResultStatusCount.at_risk} Key Results • {kpiStatusCount.at_risk} KPIs
                            </p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <h3 className="text-gray-800 font-semibold">Not Achieved</h3>
                            <p className="text-2xl font-bold text-gray-600">
                                - Objectives
                            </p>
                            <p className="text-sm text-gray-700">
                                - Key Results • {kpiStatusCount.not_achieved} KPIs
                            </p>
                        </div>
                    </div>
                </div>

                {/* Formula Explanation */}
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h3 className="text-blue-800 font-semibold mb-2">Status Determination Formula</h3>
                    <ul className="text-sm text-blue-700 list-disc list-inside space-y-1">
                        <li><strong>Objectives:</strong> Achieved if 100% of Key Results are achieved, On Track if 50-99% are achieved, At Risk if less than 50% are achieved</li>
                        <li><strong>Key Results:</strong> Achieved if 100% of KPIs are achieved, On Track if 50-99% are achieved, At Risk if less than 50% are achieved</li>
                        <li><strong>KPIs:</strong> 
                            {selectedType === 'strategy' 
                                ? ' Directly measured - Achieved or Not Achieved based on target achievement'
                                : ' Achieved if ≥100% of target, On Track if 80-99%, At Risk if 50-79%, Not Achieved if less than 50%'
                            }
                        </li>
                    </ul>
                </div>
            </div>
        </AppLayout>
    );
}