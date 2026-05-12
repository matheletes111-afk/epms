import React, { useState, useEffect } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import axios from 'axios';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function PlanDashboard({
    fiveYearPlans = [],
    departments = [],
    initialFinancialYears = [],
}: {
    fiveYearPlans: Array<{ five_year_plan_id: string; five_year_plan_name: string }>;
    departments: Array<{ department_id: string; department_name: string }>;
    initialFinancialYears: Array<{ fiscal_year_id: string; fiscal_year: string; five_year_plan_id: string }>;
}) {
    const [selectedPlanId, setSelectedPlanId] = useState('');
    const [filteredFinancialYears, setFilteredFinancialYears] = useState([]);
    const [selectedFinancialYearId, setSelectedFinancialYearId] = useState('');
    const [selectedDepartmentId, setSelectedDepartmentId] = useState('');
    const [divisions, setFilteredDivisions] = useState([]);
    const [selectedDivisionId, setSelectedDivisionId] = useState('');
    const [objectivesData, setObjectivesData] = useState([]);
    const [performanceReviewType, setPerformanceReviewType] = useState('');
    const [isLoading, setIsLoading] = useState({
        financialYears: false,
        divisions: false,
        objectives: false,
    });

    const handlePlanChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const planId = e.target.value;
        setSelectedPlanId(planId);
        setSelectedFinancialYearId(''); // Reset financial year selection
        setObjectivesData([]); // Clear objectives data

        if (planId) {
            await fetchFilteredFinancialYears(planId);
        } else {
            setFilteredFinancialYears([]); // Clear financial years if no plan is selected
        }
    };

    const fetchFilteredFinancialYears = async (planId: string) => {
        setIsLoading((prev) => ({ ...prev, financialYears: true }));
        try {
            const response = await axios.get(route('financial-years.by-plan', { planId }));
            setFilteredFinancialYears(response.data.data || []);
        } catch (error) {
            console.error('Error fetching financial years:', error);
            setFilteredFinancialYears([]);
        } finally {
            setIsLoading((prev) => ({ ...prev, financialYears: false }));
        }
    };

    const handleFinancialYearChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const financialYearId = e.target.value;
        setSelectedFinancialYearId(financialYearId);
        setObjectivesData([]); // Clear objectives data when financial year changes

        if (selectedPlanId && financialYearId) {
            await fetchObjectives(selectedPlanId, financialYearId);
        }
    };

    const fetchObjectives = async (planId: string, financialYearId: string, reviewType: string) => {
        setIsLoading((prev) => ({ ...prev, objectives: true }));
        try {
            const params = {
                planId,
                financial_year: financialYearId,
                department_id: selectedDepartmentId || undefined,
                division_id: selectedDivisionId || undefined,
                review_type: reviewType || undefined,
            };

            console.log('Current state when fetching:', {
                selectedDepartmentId,
                selectedDivisionId,
                params
            });

            const response = await axios.get(route('performance.objectives.by-plan-year', params));
            // console.log('Received data:', response.data.data);
            setObjectivesData(response.data.data || []);
        } catch (error) {
            console.error('Error fetching objectives:', error);
            setObjectivesData([]);
        } finally {
            setIsLoading((prev) => ({ ...prev, objectives: false }));
        }
    };

    const handleDepartmentChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const departmentId = e.target.value;
        setSelectedDepartmentId(departmentId);
        setSelectedDivisionId(''); // Reset division selection

        if (departmentId) {
            await fetchDivisions(departmentId);
        } else {
            setFilteredDivisions([]);
        }

        // Trigger objectives refresh if we have required filters
        if (selectedPlanId && selectedFinancialYearId) {
            await fetchObjectives(selectedPlanId, selectedFinancialYearId);
        }
    };

    const handleDivisionChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const divisionId = e.target.value;
        setSelectedDivisionId(divisionId); // Set the division ID first

        // Use a timeout to ensure state is updated before fetching
        setTimeout(() => {
            if (selectedPlanId && selectedFinancialYearId) {
                fetchObjectives(selectedPlanId, selectedFinancialYearId);
            }
        }, 0);
    };

    const fetchDivisions = async (departmentId: string) => {
        setIsLoading((prev) => ({ ...prev, divisions: true }));
        try {
            const response = await axios.get(route('divisions.by-department', { departmentId }));
            setFilteredDivisions(response.data.data || []);
            // Remove this line - it's causing issues
            // fetchObjectives 
        } catch (error) {
            console.error('Error fetching divisions:', error);
            setFilteredDivisions([]);
        } finally {
            setIsLoading((prev) => ({ ...prev, divisions: false }));
        }
    };


    const filteredObjectives = objectivesData.filter(obj => {
        // If no filters selected, show all
        if (!selectedDepartmentId && !selectedDivisionId) return true;

        // Check department match if selected
        const departmentMatch = !selectedDepartmentId ||
            obj.department_id?.toString() === selectedDepartmentId.toString();

        // Check division match if selected
        const divisionMatch = !selectedDivisionId ||
            obj.division_id?.toString() === selectedDivisionId.toString();

        return departmentMatch && divisionMatch;
    });

    // Helper component for rendering KPI cells
    const renderKPICell = (objective, renderContent) => {
        return objective.performance_key_results?.map((keyResult) => (
            <div key={keyResult.performance_key_results_id} className="space-y-2">
                {keyResult.performance_kpis?.map((kpi) => (
                    <div key={kpi.performance_kpis_id} className="p-1 border-b border-gray-100">
                        {renderContent(kpi)}
                    </div>
                ))}
            </div>
        ));
    };

    const renderKPIStatus = (objective, renderContent) => {
        const achievedStatuses = [];

        objective.performance_key_results?.forEach((keyResult) => {

            keyResult.performance_kpis?.forEach((kpi) => {
                const status = renderContent(kpi); // This will give the achieved status
                // console.log('KPI status:', kpi.updates[0]?.achievement_status);

                if (status !== undefined) {
                    achievedStatuses.push(status);
                }
            });
        });

        return achievedStatuses;
    };



    const preparePieChartData = () => {
        if (!objectivesData.length) {
            console.log('No objectives data available');
            return [];
        }

        const statusMap = {
            3: 'At Risk',
            4: 'On Track',
            5: 'Achieved',
            // Add other status codes as needed
        };

        const statusCounts = {
            'Achieved': 0,
            'On Track': 0,
            'At Risk': 0,
            'Not Started': 0
        };

        let totalKPIs = 0;
        let unmappedStatuses = new Set();

        objectivesData.forEach(objective => {
            objective.performance_key_results?.forEach(keyResult => {
                keyResult.performance_kpis?.forEach(kpi => {
                    totalKPIs++;
                    const statusValue = kpi?.updates?.[0]?.achieved_value;

                    if (statusValue in statusMap) {
                        statusCounts[statusMap[statusValue]]++;
                    } else if (statusValue === undefined || statusValue === null) {
                        statusCounts['Not Started']++;
                    } else {
                        unmappedStatuses.add(statusValue);
                        statusCounts['Not Started']++;
                    }
                });
            });
        });

        // Log debugging information
        // console.log('Pie chart statistics:', {
        //     totalKPIs,
        //     statusCounts,
        //     unmappedStatuses: Array.from(unmappedStatuses),
        //     sampleData: objectivesData.slice(0, 2) // Show first 2 objectives for inspection
        // });

        // Filter out statuses with 0 counts
        const result = Object.entries(statusCounts)
            .filter(([_, count]) => count > 0)
            .map(([name, value]) => ({
                name,
                value,
                percent: totalKPIs > 0 ? ((value / totalKPIs) * 100).toFixed(1) + '%' : '0%'
            }));

        // console.log('Final pie chart data:', result);
        return result;
    };

    const pieChartData = preparePieChartData();

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

    const statusClasses = {
        1: 'bg-green-50 border-l-4 border-green-500', // Achieved
        2: 'bg-yellow-50 border-l-4 border-yellow-500', // On Track
        3: 'bg-red-50 border-l-4 border-red-500', // At Risk
    };

    // Status badge component
    const StatusBadge = ({ status }) => (
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
      ${status === 'Completed' ? 'bg-green-100 text-green-800' :
                status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'}`}>
            {status}
        </span>
    );

    // Progress bar component
    const ProgressBar = ({ progress }) => (
        <>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                    className="bg-blue-600 h-2.5 rounded-full"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
            <span className="text-xs">{progress}%</span>
        </>
    );

    const truncateText = (text, maxWords) => {
        if (!text) return ''; // Handle empty or undefined text

        const words = text.split(' ');
        if (words.length <= maxWords) {
            return text; // Return the full text if it has fewer words than the limit
        }

        // Split the text into chunks of `maxWords` words
        const chunks = [];
        for (let i = 0; i < words.length; i += maxWords) {
            chunks.push(words.slice(i, i + maxWords).join(' '));
        }

        // Join the chunks with line breaks
        return chunks.map((chunk, index) => (
            <React.Fragment key={index}>
                {chunk}
                {index < chunks.length - 1 && <br />}
            </React.Fragment>
        ));
    };

    const handlePerformaceReviewTypeChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const performanceReviewType = e.target.value;
        setPerformanceReviewType(performanceReviewType);

        if (selectedPlanId && selectedFinancialYearId) {
            await fetchObjectives(selectedPlanId, selectedFinancialYearId, performanceReviewType);
        }
    };





    return (
        <AppLayout>
            <Head title="Performance Plan Report Details" />
            <div className="flex h-full flex-col gap-4 p-4">
                <h1 className="text-2xl font-bold">Performance Plan Report Details</h1>

                <div className="flex flex-col md:flex-row gap-6">
                    {/* Left Column - Filters */}
                    <div className="md:w-1/4 w-full space-y-6">
                        {/* Five-Year Plan and Financial Year Dropdowns */}
                        <div>
                            <h2 className="font-medium mb-2">Select Five-Year Plan and Financial Year</h2>
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center gap-2">
                                    <Label className="font-medium">Five-Year Plan:</Label>
                                    <select
                                        className="border px-3 py-2 rounded-md w-full"
                                        value={selectedPlanId}
                                        onChange={handlePlanChange}
                                    >
                                        <option value="">Select a plan</option>
                                        {fiveYearPlans.map((plan) => (
                                            <option key={plan.five_year_plan_id} value={plan.five_year_plan_id}>
                                                {plan.five_year_plan_name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Label className="font-medium">Financial Year:</Label>
                                    <select
                                        className="border px-3 py-2 rounded-md w-full"
                                        value={selectedFinancialYearId}
                                        onChange={handleFinancialYearChange}
                                        disabled={isLoading.financialYears || !selectedPlanId}
                                    >
                                        <option value="">Select a financial year</option>
                                        {filteredFinancialYears.map((year) => (
                                            <option key={year.fiscal_year_id} value={year.fiscal_year_id}>
                                                {year.fiscal_year}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Label className="font-medium"> Performance Review Type :</Label>
                                    <select
                                        className="border px-3 py-2 rounded-md w-[300px]"
                                        // value={selectedFinancialYearId}
                                        onChange={handlePerformaceReviewTypeChange}

                                    >
                                        <option value="">Select a performance review type </option>
                                        <option value="1">Quterly</option>
                                        <option value="2">Half Yearly</option>
                                        <option value="3">Yearly</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Department and Division Dropdowns */}
                        <div>
                            <h2 className="font-medium mb-2">Select Department and Division</h2>
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center gap-2">
                                    <Label className="font-medium">Department:</Label>
                                    <select
                                        className="border px-3 py-2 rounded-md w-full"
                                        value={selectedDepartmentId}
                                        onChange={handleDepartmentChange}
                                        disabled={isLoading.divisions}
                                    >
                                        <option value="">Select a department</option>
                                        {departments.map((dept) => (
                                            <option key={dept.department_id} value={dept.department_id}>
                                                {dept.department_name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {selectedDepartmentId && (
                                    <div className="flex items-center gap-2">
                                        <Label className="font-medium">Division:</Label>
                                        <select
                                            className="border px-3 py-2 rounded-md w-full"
                                            value={selectedDivisionId}
                                            onChange={handleDivisionChange}
                                            disabled={isLoading.divisions || isLoading.objectives}
                                        >
                                            <option value="">Select a division</option>
                                            {divisions.map((div) => (
                                                <option key={div.division_id} value={div.division_id}>
                                                    {div.division_name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    

                    {/* Right Column - Chart */}
                    <div className="md:w-1/2 w-full">
    <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-4 text-left">Performance Overview</h2>
        {objectivesData.length > 0 ? (
            <div className="h-64 flex items-start justify-start pl-4">
                <ResponsiveContainer width={250} height={250}>
                    <PieChart>
                        <Pie
                            data={pieChartData}
                            cx="50%"
                            cy="50%"
                            outerRadius={70}
                            fill="#8884d8"
                            dataKey="value"
                            label={({ name, percent, value }) =>
                                value > 0 ? `${name}: ${(percent * 100).toFixed(0)}%` : ""
                            }
                        >
                            {pieChartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        ) : (
            <div className="flex items-center justify-center h-64 text-gray-500">
                Select filters to view performance data
            </div>
        )}
    </div>
</div>


                                                
                </div>


<div className="flex justify-start gap-4 mt-6">
    <Button
        onClick={() => {
            const params = new URLSearchParams();
            if (selectedPlanId) params.append('fiveyearplan', selectedPlanId);
            if (selectedFinancialYearId) params.append('fiscal_year', selectedFinancialYearId);
            if (selectedDepartmentId) params.append('department_id', selectedDepartmentId);
            if (selectedDivisionId) params.append('division_id', selectedDivisionId);
            if (performanceReviewType) params.append('review_type', performanceReviewType);

            const url = `/admin/reports/performance-plan/excel?${params.toString()}`;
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
            if (selectedFinancialYearId) params.append('fiscal_year', selectedFinancialYearId);
            if (selectedDepartmentId) params.append('department_id', selectedDepartmentId);
            if (selectedDivisionId) params.append('division_id', selectedDivisionId);
            if (performanceReviewType) params.append('review_type', performanceReviewType);

            const url = `/admin/reports/performance-plan/pdf?${params.toString()}`;
            window.open(url, '_blank');
        }}
        className="bg-blue-600 text-white hover:bg-blue-700"
    >
        Download PDF
    </Button>
</div>

                {/* Objectives Table */}
                {isLoading.objectives ? (
                    <div className="flex justify-center items-center py-8">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                    </div>
                ) : filteredObjectives.length > 0 ? (
                    <div className="mt-6">
                        <div className="border rounded-lg overflow-hidden">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Objective
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            KeyResults
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            KPI
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Performance Standard
                                            <th>Baseline | Target</th>
                                        </th>

                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Trend Value
                                            <th>Outstanding | Very Good | Good | Fair</th>
                                        </th>

                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Approved Budget (Nu. Million)
                                            <th>Current | Capital</th>
                                        </th>

                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Remarks
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredObjectives.map((objective) => {

                                        // Get all achieved statuses for the current objective
                                        const allStatuses = renderKPIStatus(objective, (kpi) => kpi.updates[0]?.achievement_status);

                                        // Calculate the achievedStatus based on the highest value
                                        const achievedStatus = allStatuses.length > 0 ? Math.max(...allStatuses) : 0;

                                        console.log('All achieved statuses:', allStatuses);
                                        console.log('Selected achievedStatus (max):', achievedStatus);


                                        return (
                                            <tr key={objective.performance_objective_id} className={`${statusClasses[achievedStatus] || ''} hover:bg-gray-50`}>
                                                {/* Strategy Key Result (Objective) */}
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    {truncateText(objective.strategy_key_result?.key_result, 2)}
                                                </td>

                                                {/* Key Results */}
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {objective.performance_key_results?.map((keyResult) => (
                                                        <div key={keyResult.performance_key_results_id}>
                                                            {truncateText(keyResult.key_result, 2)}
                                                        </div>
                                                    ))}
                                                </td>

                                                {/* KPIs with Weight, Target, Baseline */}
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {renderKPICell(objective, (kpi) => (
                                                        <>
                                                            <div className="font-medium">
                                                                {truncateText(kpi.key_performance_indicator, 2)}
                                                            </div>
                                                            <div className="text-xs text-gray-600">
                                                                Weight: {kpi.kpi_weightage}% | Target: {truncateText(kpi.target_value, 3)} | Baseline: {truncateText(kpi.base_line_value, 3)}
                                                            </div>
                                                        </>
                                                    ))}
                                                </td>

                                                {/* Performance Standard */}
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {renderKPICell(objective, (kpi) => (
                                                        <div className="text-xs text-gray-600">
                                                            {truncateText(kpi.base_line_value, 3)} | {truncateText(kpi.target_value, 3)}
                                                        </div>
                                                    ))}
                                                </td>

                                                {/* Trend Values */}
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {renderKPICell(objective, (kpi) => (
                                                        <div className="text-xs text-gray-600">
                                                            {kpi.trend_value_outstanding} | {kpi.trend_value_very_good} |
                                                            {kpi.trend_value_good} | {kpi.trend_value_fair}
                                                        </div>
                                                    ))}
                                                </td>

                                                {/* Budgets */}
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {renderKPICell(objective, (kpi) => (
                                                        <div className="text-xs text-gray-600">
                                                            {kpi.current_budget} | {kpi.capital_budget}
                                                        </div>
                                                    ))}
                                                </td>

                                                {/* Status */}
                                                {/* Status */}
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {renderKPICell(objective, (kpi) => (
                                                        <div className="text-xs text-gray-600">
                                                            {kpi?.updates?.length > 0 ? kpi.updates[0].achieved_value : 'N/A'}
                                                        </div>
                                                    ))}
                                                </td>


                                                {/* Progress */}
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {renderKPICell(objective, (kpi) => (
                                                        <div className="text-xs text-gray-600">
                                                            {kpi?.updates?.length > 0 ? kpi.updates[0].remarks : 'N/A'}
                                                        </div>
                                                    ))}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>

                            </table>
                        </div>
                    </div>
                ) : selectedFinancialYearId && (
                    <div className="mt-6 p-4 bg-gray-50 rounded-lg text-center text-gray-500">
                        No objectives found for the selected criteria
                    </div>
                )}

            </div>
        </AppLayout>
    );
}