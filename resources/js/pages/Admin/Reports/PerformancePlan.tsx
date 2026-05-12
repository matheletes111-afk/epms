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

    const fetchObjectives = async (planId: string, financialYearId: string) => {
        setIsLoading((prev) => ({ ...prev, objectives: true }));
        try {
            const params = {
                planId,
                financial_year: financialYearId,
                department_id: selectedDepartmentId || undefined,
                division_id: selectedDivisionId || undefined
            };

            console.log('Current state when fetching:', {
                selectedDepartmentId,
                selectedDivisionId,
                params
            });

            const response = await axios.get(route('performance.objectives.by-plan-year', params));
            console.log('Received data:', response.data.data);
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


    // const handleDivisionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    //     setSelectedDivisionId(e.target.value);
    // };

    // Add this function to your component
    // const handleSubmitForApproval = async () => {
    //     // Collect all KPI IDs from the filtered objectives
    //     const kpiIds = filteredObjectives.flatMap(objective =>
    //         objective.performance_key_results?.flatMap(keyResult =>
    //             keyResult.performance_kpis?.map(kpi => kpi.performance_kpis_id)
    //         )
    //     ).filter(Boolean); // Remove any undefined/null values

    //     if (kpiIds.length === 0) {
    //         alert('No KPIs to submit for approval');
    //         return;
    //     }

    //     if (!confirm(`Are you sure you want to submit ${kpiIds.length} KPIs for approval?`)) {
    //         return;
    //     }

    //     try {
    //         const response = await axios.post(route('performance-kpis.submit-for-approval'), {
    //             kpi_ids: kpiIds
    //         });

    //         if (response.data.status === 'success') {
    //             alert(response.data.message);
    //             // Refresh the data to show updated status
    //             if (selectedPlanId && selectedFinancialYearId) {
    //                 await fetchObjectives(selectedPlanId, selectedFinancialYearId);
    //             }
    //         } else {
    //             throw new Error(response.data.message);
    //         }
    //     } catch (error) {
    //         console.error('Submission error:', error);
    //         alert('Failed to submit KPIs for approval. Please try again.');
    //     }
    // };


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
        console.log('Pie chart statistics:', {
            totalKPIs,
            statusCounts,
            unmappedStatuses: Array.from(unmappedStatuses),
            sampleData: objectivesData.slice(0, 2) // Show first 2 objectives for inspection
        });

        // Filter out statuses with 0 counts
        const result = Object.entries(statusCounts)
            .filter(([_, count]) => count > 0)
            .map(([name, value]) => ({
                name,
                value,
                percent: totalKPIs > 0 ? ((value / totalKPIs) * 100).toFixed(1) + '%' : '0%'
            }));

        console.log('Final pie chart data:', result);
        return result;
    };

    const pieChartData = preparePieChartData();

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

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




    return (
        <AppLayout>
            <Head title="Performance Plan Report" />
            <div className="flex h-full flex-col gap-4 p-4">
                <h1 className="text-2xl font-bold">Performance Plan Report</h1>

                <div className="flex flex-col md:flex-row gap-6">
                    {/* Left Column - Filters */}
                    <div className="md:w-1/3 w-full space-y-6">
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


                    <div className="flex justify-end gap-4 mt-6">
                        <Button
                            onClick={() => {
                                const params = new URLSearchParams();
                                if (selectedPlanId) params.append('fiveyearplan', selectedPlanId);
                                if (selectedFinancialYearId) params.append('fiscal_year', selectedFinancialYearId);
                                if (selectedDepartmentId) params.append('department_id', selectedDepartmentId);
                                if (selectedDivisionId) params.append('division_id', selectedDivisionId);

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

                                const url = `/admin/reports/performance-plan/pdf?${params.toString()}`;
                                window.open(url, '_blank');
                            }}
                            className="bg-blue-600 text-white hover:bg-blue-700"
                        >
                            Download PDF
                        </Button>
                    </div>


                    {/* Right Column - Chart */}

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
                                        {/* <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Progress
                                        </th> */}
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredObjectives.map((objective) => (
                                        <tr key={objective.performance_objective_id}>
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
                                                        {kpi.review_status ? kpi.review_status : 'N/A'}
                                                    </div>
                                                ))}
                                            </td>


                                            {/* Progress */}
                                            {/* <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                <ProgressBar progress={objective.progress} />
                                            </td> */}
                                        </tr>
                                    ))}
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