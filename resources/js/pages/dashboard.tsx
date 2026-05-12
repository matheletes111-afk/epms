import { Head } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { type BreadcrumbItem } from "@/types";
import { useState, useEffect } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    LineChart,
    Line,
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    AreaChart,
    Area,
    CartesianGrid
} from "recharts";
import { router } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: "Dashboard", href: "/dashboard" },
];

interface DashboardProps {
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
        not_achieved: number;
    };
    departmentPerformance: Array<{ name: string; value: number }>;
    budgetData: Array<{
        year: string;
        capitalAllocated: number;
        capitalUtilized: number;
        currentAllocated: number;
        currentUtilized: number;
        utilizationRate: number;
    }>;
    convictionRate: Array<{ year: string; rate: number }>;
    cpiData: Array<{ series: string; score: number; global_rank: number }>;
    niaData: Array<{ series: string; Score: number; Level: string }>;
    acaData: Array<{ 
        assessment_year: string;
        independence_status_high: number;
        financial_resources_high: number;
        accountability_integrity_high: number;
        detection_investigation_high: number;
        prevention_outreach_high: number;
        cooperation_relations_high: number;
    }>;
    fiscalYears: Array<{ fiscal_year_id: number; fiscal_year: string }>;
}

// Status colors
const STATUS_COLORS = {
    achieved: '#10B981', // green-500
    on_track: '#F59E0B', // yellow-500
    at_risk: '#EF4444',  // red-500
    not_achieved: '#6B7280' // gray-500
};

// ACA Assessment categories
const ACACategories = [
    { subject: 'Independence', key: 'independence_status_high' },
    { subject: 'Financial Resources', key: 'financial_resources_high' },
    { subject: 'Accountability & Integrity', key: 'accountability_integrity_high' },
    { subject: 'Detection & Investigation', key: 'detection_investigation_high' },
    { subject: 'Prevention & Outreach', key: 'prevention_outreach_high' },
    { subject: 'Cooperation & Relations', key: 'cooperation_relations_high' },
];

export default function Dashboard({
    objectiveStatusCount,
    keyResultStatusCount,
    kpiStatusCount,
    departmentPerformance,
    budgetData,
    convictionRate,
    cpiData,
    niaData,
    acaData,
    fiscalYears
}: DashboardProps) {
    const [selectedFiscalYear, setSelectedFiscalYear] = useState<string>(fiscalYears[0]?.fiscal_year || '');
    const [objectivesData, setObjectivesData] = useState({
        objectives: 0,
        keyResults: 0,
        kpis: 0,
        onTrack: 0,
        atRisk: 0,
        achieved: 0
    });

    // Calculate totals from status counts
    useEffect(() => {
        const totalObjectives = objectiveStatusCount.achieved + objectiveStatusCount.on_track + objectiveStatusCount.at_risk;
        const totalKeyResults = keyResultStatusCount.achieved + keyResultStatusCount.on_track + keyResultStatusCount.at_risk;
        const totalKpis = kpiStatusCount.achieved + kpiStatusCount.not_achieved;

        setObjectivesData({
            objectives: totalObjectives,
            keyResults: totalKeyResults,
            kpis: totalKpis,
            onTrack: objectiveStatusCount.on_track,
            atRisk: objectiveStatusCount.at_risk,
            achieved: objectiveStatusCount.achieved
        });
    }, [objectiveStatusCount, keyResultStatusCount, kpiStatusCount]);

    // Prepare data for the objectives pie chart
    const objectivesPieData = [
        { name: 'Achieved', value: objectiveStatusCount.achieved, color: STATUS_COLORS.achieved },
        { name: 'On Track', value: objectiveStatusCount.on_track, color: STATUS_COLORS.on_track },
        { name: 'At Risk', value: objectiveStatusCount.at_risk, color: STATUS_COLORS.at_risk },
    ];

    // Prepare data for the key results pie chart
    const keyResultsPieData = [
        { name: 'Achieved', value: keyResultStatusCount.achieved, color: STATUS_COLORS.achieved },
        { name: 'On Track', value: keyResultStatusCount.on_track, color: STATUS_COLORS.on_track },
        { name: 'At Risk', value: keyResultStatusCount.at_risk, color: STATUS_COLORS.at_risk },
    ];

    // Prepare data for the KPIs pie chart
    const kpisPieData = [
        { name: 'Achieved', value: kpiStatusCount.achieved, color: STATUS_COLORS.achieved },
        { name: 'Not Achieved', value: kpiStatusCount.not_achieved, color: STATUS_COLORS.not_achieved },
    ];

    // Prepare ACA data for radar chart
    const acaRadarData = acaData.length > 0 
        ? ACACategories.map(category => ({
            subject: category.subject,
            A: acaData[0][category.key as keyof typeof acaData[0]] || 0
        }))
        : [];

    const handleFiscalYearChange = (fiscalYear: string) => {
        setSelectedFiscalYear(fiscalYear);
        // Make API call to fetch data for the selected fiscal year
        router.get('/dashboard', { fiscal_year: fiscalYear }, {
            preserveState: true,
            replace: true,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            {/* Filter Section */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Performance Dashboard</h1>
                <div className="flex items-center space-x-4">
                    <span className="text-sm font-medium">Select Fiscal Year:</span>
                    <select
                        value={selectedFiscalYear}
                        onChange={(e) => handleFiscalYearChange(e.target.value)}
                        className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        {fiscalYears.map((year) => (
                            <option key={year.fiscal_year_id} value={year.fiscal_year}>
                                {year.fiscal_year}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* Objectives Status */}
                <div className="bg-white p-4 rounded-xl shadow">
                    <h2 className="font-bold mb-2">Objectives & KPIs Status</h2>
                    <div className="flex justify-between items-center mb-4">
                        <div>
                            <p className="text-sm text-gray-600">Total: {objectivesData.objectives}</p>
                        </div>
                        <div className="h-20 w-20">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={objectivesPieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={20}
                                        outerRadius={35}
                                        paddingAngle={2}
                                        dataKey="value"
                                    >
                                        {objectivesPieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3 text-xs">
                        <span className="px-2 py-1 rounded-full bg-green-100 text-green-800">
                            Achieved: {objectivesData.achieved}
                        </span>
                        <span className="px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">
                            On Track: {objectivesData.onTrack}
                        </span>
                        <span className="px-2 py-1 rounded-full bg-red-100 text-red-800">
                            At Risk: {objectivesData.atRisk}
                        </span>
                    </div>
                </div>

                {/* Key Results Status */}
                <div className="bg-white p-4 rounded-xl shadow">
                    <h2 className="font-bold mb-2">Key Results Status</h2>
                    <div className="flex justify-between items-center mb-4">
                        <div>
                            <p className="text-sm text-gray-600">Total: {objectivesData.keyResults}</p>
                        </div>
                        <div className="h-20 w-20">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={keyResultsPieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={20}
                                        outerRadius={35}
                                        paddingAngle={2}
                                        dataKey="value"
                                    >
                                        {keyResultsPieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3 text-xs">
                        <span className="px-2 py-1 rounded-full bg-green-100 text-green-800">
                            Achieved: {keyResultStatusCount.achieved}
                        </span>
                        <span className="px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">
                            On Track: {keyResultStatusCount.on_track}
                        </span>
                        <span className="px-2 py-1 rounded-full bg-red-100 text-red-800">
                            At Risk: {keyResultStatusCount.at_risk}
                        </span>
                    </div>
                </div>

                {/* KPIs Status */}
                <div className="bg-white p-4 rounded-xl shadow">
                    <h2 className="font-bold mb-2">KPIs Status</h2>
                    <div className="flex justify-between items-center mb-4">
                        <div>
                            <p className="text-sm text-gray-600">Total: {objectivesData.kpis}</p>
                        </div>
                        <div className="h-20 w-20">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={kpisPieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={20}
                                        outerRadius={35}
                                        paddingAngle={2}
                                        dataKey="value"
                                    >
                                        {kpisPieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3 text-xs">
                        <span className="px-2 py-1 rounded-full bg-green-100 text-green-800">
                            Achieved: {kpiStatusCount.achieved}
                        </span>
                        <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-800">
                            Not Achieved: {kpiStatusCount.not_achieved}
                        </span>
                    </div>
                </div>

                {/* Department Performance */}
                <div className="bg-white p-4 rounded-xl shadow">
                    <h2 className="font-bold mb-2">Performance Status DepartmentWise</h2>
                    <BarChart width={300} height={200} data={departmentPerformance}>
                        <XAxis dataKey="name" />
                        <YAxis domain={[0, 100]} />
                        <Tooltip formatter={(value) => [`${value}%`, 'Implementation Status']} />
                        <Bar dataKey="value" fill="#3b82f6" />
                    </BarChart>
                </div>

                {/* Budget Utilization */}
                <div className="bg-white p-4 rounded-xl shadow">
                    <h2 className="font-bold mb-2">Budget Utilization</h2>
                    <BarChart width={350} height={250} data={budgetData} barGap={0}>
                        <XAxis dataKey="year" />
                        <YAxis />
                        <Tooltip formatter={(value, name) => {
                            const formattedValue = typeof value === 'number' ? value.toLocaleString() : value;
                            const formattedName = name.toString().replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                            return [formattedValue, formattedName];
                        }} />
                        <Legend />
                        <Bar dataKey="capitalAllocated" stackId="capital" fill="#3b82f6" name="Capital Allocated" />
                        <Bar dataKey="capitalUtilized" stackId="capital" fill="#60a5fa" name="Capital Utilized" />
                        <Bar dataKey="currentAllocated" stackId="current" fill="#10b981" name="Current Allocated" />
                        <Bar dataKey="currentUtilized" stackId="current" fill="#34d399" name="Current Utilized" />
                    </BarChart>
                </div>

                {/* CPI Score by year */}
                <div className="bg-white p-4 rounded-xl shadow">
                    <h2 className="font-bold mb-2">CPI Score Trend</h2>
                    <LineChart width={300} height={200} data={cpiData}>
                        <XAxis dataKey="series" />
                        <YAxis domain={[0, 100]} />
                        <Tooltip formatter={(value) => [`${value}`, 'CPI Score']} />
                        <CartesianGrid strokeDasharray="3 3" />
                        <Line type="monotone" dataKey="score" stroke="#8b5cf6" strokeWidth={2} />
                    </LineChart>
                </div>

                {/* NIA Score */}
                <div className="bg-white p-4 rounded-xl shadow">
                    <h2 className="font-bold mb-2">National Integrity Assessment</h2>
                    <AreaChart width={300} height={200} data={niaData}>
                        <XAxis dataKey="series" />
                        <YAxis domain={[0, 100]} />
                        <Tooltip formatter={(value) => [`${value}`, 'NIA Score']} />
                        <CartesianGrid strokeDasharray="3 3" />
                        <Area type="monotone" dataKey="Score" stroke="#ec4899" fill="#fbcfe8" />
                    </AreaChart>
                </div>

                {/* Conviction Rate */}
                <div className="bg-white p-4 rounded-xl shadow">
                    <h2 className="font-bold mb-2">Conviction Rate</h2>
                    <LineChart width={300} height={200} data={convictionRate}>
                        <XAxis dataKey="year" />
                        <YAxis domain={[0, 100]} />
                        <Tooltip formatter={(value) => [`${value}%`, 'Conviction Rate']} />
                        <Line type="monotone" dataKey="rate" stroke="#ef4444" strokeWidth={2} />
                    </LineChart>
                </div>

                {/* ACA Assessment */}
                <div className="bg-white p-4 rounded-xl shadow col-span-2">
                    <h2 className="font-bold mb-2">Anti-Corruption Agency Assessment</h2>
                    <RadarChart outerRadius={90} width={500} height={300} data={acaRadarData}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" />
                        <PolarRadiusAxis domain={[0, 100]} />
                        <Radar
                            name="Assessment"
                            dataKey="A"
                            stroke="#0ea5e9"
                            fill="#0ea5e9"
                            fillOpacity={0.6}
                        />
                        <Tooltip formatter={(value) => [`${value}%`, 'Score']} />
                    </RadarChart>
                </div>
            </div>

            {/* Status Formula Explanation */}
            <div className="mt-6 bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="text-blue-800 font-semibold mb-2">Status Determination Formula</h3>
                <ul className="text-sm text-blue-700 list-disc list-inside space-y-1">
                    <li><strong>Objectives:</strong> Achieved if 100% of Key Results are achieved, On Track if 50-99% are achieved, At Risk if less than 50% are achieved</li>
                    <li><strong>Key Results:</strong> Achieved if 100% of KPIs are achieved, On Track if 50-99% are achieved, At Risk if less than 50% are achieved</li>
                    <li><strong>KPIs:</strong> Directly measured - Achieved or Not Achieved based on target achievement</li>
                </ul>
            </div>
        </AppLayout>
    );
}