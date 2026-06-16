import React, { useState, useMemo, useEffect } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import axios from 'axios';

export default function PlanDashboard({
    fiveYearPlans = [],
    departments = [],
    initialFinancialYears = [],
    userDepartment = null
}: {
    fiveYearPlans: Array<{ five_year_plan_id: string; five_year_plan_name: string }>;
    departments: Array<{ department_id: string; department_name: string }>;
    initialFinancialYears: Array<{ fiscal_year_id: string; fiscal_year: string; five_year_plan_id: string }>;
    userDepartment: { department_id: string; department_name: string } | null;
}) {
    const [selectedPlanId, setSelectedPlanId] = useState('');
    const [filteredFinancialYears, setFilteredFinancialYears] = useState([]);
    const [selectedFinancialYearId, setSelectedFinancialYearId] = useState('');
       const [selectedDepartmentId, setSelectedDepartmentId] = useState(userDepartment?.department_id || '');
   
    const [divisions, setFilteredDivisions] = useState([]);
    const [selectedDivisionId, setSelectedDivisionId] = useState('');
    const [objectivesData, setObjectivesData] = useState([]);
    const [isLoading, setIsLoading] = useState({
        financialYears: false,
        divisions: false,
        objectives: false,
    });

      // Auto-fetch divisions when user department is set
    useEffect(() => {
        if (userDepartment?.department_id) {
            fetchDivisions(userDepartment.department_id);
        }
    }, [userDepartment]);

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

            console.log('Fetching objectives with params:', params);
            const response = await axios.get(route('performance.objectives.by-plan-year', params));
            console.log('Received objectives data:', response.data.data);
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
        setSelectedDivisionId(divisionId);

        // Trigger objectives refresh if we have required filters
        if (selectedPlanId && selectedFinancialYearId) {
            await fetchObjectives(selectedPlanId, selectedFinancialYearId);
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

    const filteredObjectives = useMemo(() => {
        return objectivesData.filter(obj => {
            // If no department selected, show all objectives for the plan/year
            if (!selectedDepartmentId && !selectedDivisionId) return true;

            // Check department match if selected
            const departmentMatch = !selectedDepartmentId || 
                obj.department_id === selectedDepartmentId ||
                (obj.responsible_departments && (
                    obj.responsible_departments.includes(selectedDepartmentId) ||
                    obj.responsible_departments.includes(Number(selectedDepartmentId)) ||
                    obj.responsible_departments.includes(String(selectedDepartmentId))
                ));

            // Check division match if selected (only if department is selected)
            const divisionMatch = !selectedDivisionId || obj.division_id === selectedDivisionId;

            return departmentMatch && divisionMatch;
        });
    }, [objectivesData, selectedDepartmentId, selectedDivisionId]);

    // Helper component for rendering KPI cells
    // Helper function to check if a KPI is achieved
    const getKPIColorClass = (kpi) => {
        const latestUpdate = kpi.reviews?.[0];
        // console.log(kpi)
        switch (latestUpdate?.achievement_status) {
            case 1: return 'bg-green-100'; // Achieved
            case 2: return 'bg-yellow-100'; // On Track
            case 3: return 'bg-red-100';   // At Risk
            default: return '';             // No status or unknown
        }
    };

    // Modified renderKPICell function to apply color to KPI rows
    const renderKPICell = (objective, renderContent) => {
        return objective.performance_key_results?.map((keyResult) => (
            <div key={keyResult.performance_key_results_id} className="space-y-2">
                {keyResult.performance_kpis?.map((kpi) => (
                    <div
                        key={kpi.performance_kpis_id}
                        className={`p-1 border-b border-gray-100 ${getKPIColorClass(kpi)}`}
                    >
                        {renderContent(kpi)}
                    </div>
                ))}
            </div>
        ));
    };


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

    // const getRowColorClass = (objective) => {
    //     let highestStatus = 0;

    //     // Check all KPIs in this objective to find the highest status
    //     objective.performance_key_results?.forEach(keyResult => {
    //       keyResult.performance_kpis?.forEach(kpi => {
    //         const latestUpdate = kpi.reviews?.[0];
    //         if (latestUpdate?.achievement_status > highestStatus) {
    //           highestStatus = latestUpdate.achievement_status;
    //         }
    //       });
    //     });

    //     // Return appropriate Tailwind classes based on status (matching the first code)
    //     if (highestStatus === 1) return 'bg-green-100'; // Achieved
    //     if (highestStatus === 2) return 'bg-orange-100'; // On Track
    //     if (highestStatus === 3) return 'bg-red-100'; // At Risk
    //     return ''; // Default/no status
    // };

    return (
        <AppLayout>
            <Head title="Progress Update For Review" />
            <div className="flex h-full flex-col gap-4 p-4">
                <h1 className="text-2xl font-bold">Progress Update For Review</h1>

<div className="bg-white p-4 rounded-lg shadow border space-y-6">
    {/* Five-Year Plan and Financial Year Dropdowns */}
    <div className="space-y-2">
        <h2 className="font-medium mb-2 text-gray-700">Select Five-Year Plan and Financial Year</h2>
        <div className="flex flex-wrap items-center gap-4">
            {/* Five-Year Plan Dropdown */}
            <div className="flex items-center gap-2">
                <Label className="font-medium text-gray-800">Five-Year Plan:</Label>
                <select
                    className="border px-3 py-2 rounded-md w-[300px]"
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

            {/* Financial Year Dropdown */}
            <div className="flex items-center gap-2">
                <Label className="font-medium text-gray-800">Financial Year:</Label>
                <select
                    className="border px-3 py-2 rounded-md w-[300px]"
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
    <div className="space-y-2">
        <h2 className="font-medium mb-2 text-gray-700">Select Department and Division</h2>
        <div className="flex flex-wrap items-center gap-4">
            {/* Department Dropdown */}
            <div className="flex items-center gap-2">
                {departments.length > 1 ? (
                    <>
                        <Label className="font-medium text-gray-800">Department:</Label>
                        <select
                            className="border px-3 py-2 rounded-md w-[300px]"
                            value={selectedDepartmentId}
                            onChange={handleDepartmentChange}
                        >
                            <option value="">Select a department</option>
                            {departments.map((dept) => (
                                <option key={dept.department_id} value={dept.department_id}>
                                    {dept.department_name}
                                </option>
                            ))}
                        </select>
                    </>
                ) : (
                    <Label className="font-medium text-gray-800">Department: {userDepartment?.department_name || 'N/A'}</Label>
                )}
            </div>

            {/* Division Dropdown */}
            {selectedDepartmentId && (
                <div className="flex items-center gap-2">
                    <Label className="font-medium text-gray-800">Division:</Label>
                    <select
                        className="border px-3 py-2 rounded-md w-[300px]"
                        value={selectedDivisionId}
                        onChange={handleDivisionChange}
                        disabled={isLoading.divisions}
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
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Action
                                        </th>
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
                                                    <div className="text-xs text-gray-600">
                                                        <div className="font-medium">
                                                            {truncateText(kpi.key_performance_indicator, 3)}
                                                        </div>
                                                        {/* <div className="text-xs text-gray-600">
                                                            Weight: {kpi.kpi_weightage}% | Target: {truncateText(kpi.target_value, 3)} | Baseline: {truncateText(kpi.base_line_value, 3)}
                                                        </div> */}
                                                    </div>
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
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {renderKPICell(objective, (kpi) => {
                                                    const latestUpdate = kpi.reviews?.[0]; // Get most recent update
                                                    const statusMap = {
                                                        1: { label: 'Achieved', color: 'bg-green-100 text-green-800' },
                                                        2: { label: 'On Track', color: 'bg-orange-100 text-orange-800' },
                                                        3: { label: 'At Risk', color: 'bg-red-100 text-red-800' },
                                                        0: { label: 'Not Started', color: 'bg-gray-100 text-gray-800' }
                                                    };

                                                    const statusInfo = latestUpdate?.achievement_status !== undefined
                                                        ? statusMap[latestUpdate.achievement_status]
                                                        : statusMap[0];
                                                        console.log(statusInfo);
                                                        

                                                    return (
                                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusInfo.color}`}>
                                                            {statusInfo.label}
                                                        </span>
                                                    );
                                                })}
                                            </td>

                                            {/* Remarks */}
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {renderKPICell(objective, (kpi) => {
                                                    const latestUpdate = kpi.reviews?.[0];
                                                    return (
                                                        <div className="text-xs text-gray-600 max-w-xs truncate" title={latestUpdate?.remarks}>
                                                            {latestUpdate?.remarks || 'No remarks'}
                                                        </div>
                                                    );
                                                })}
                                            </td>
                                            <td>
                                                {renderKPICell(objective, (kpi) => (
                                                    <Link
                                                        href={route('performance-kpis.review.show', {
                                                            kpi: kpi.performance_kpis_id,
                                                            objective_id: objective.performance_objective_id,
                                                            key_result_id: kpi.key_result_id,
                                                            department_id: selectedDepartmentId,
                                                            division_id: selectedDivisionId,
                                                            plan_id: selectedPlanId,
                                                            financial_year_id: selectedFinancialYearId,

                                                        })}
                                                        className='text-indigo-500 underline'
                                                    >
                                                        Review
                                                    </Link>

                                                ))}

                                            </td>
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