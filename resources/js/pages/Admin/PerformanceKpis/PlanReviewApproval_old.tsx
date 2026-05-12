import React, { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, router, Link } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import axios from 'axios';
import Objectives from '../Objectives';

export default function PlanReviewApproval({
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
    const [performanceReviewType, setPerformanceReviewType] = useState('');
    const [objectivesData, setObjectivesData] = useState([]);
    const [isLoading, setIsLoading] = useState({
        financialYears: false,
        divisions: false,
        objectives: false,
    });
    // console.log(1111);
    // console.log(departments);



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
            const response = await axios.get(route('performance.objectives.by-plan-year', {
                planId,
                financial_year: financialYearId
            }));
            // console.log(response.data);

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
        // setObjectivesData([]); // Clear objectives data

        if (departmentId) {
            await fetchDivisions(departmentId);
        } else {
            setFilteredDivisions([]); // Clear divisions if no department is selected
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

    const filteredObjectives = objectivesData.filter(obj => {
        // Filter by department if selected
        if (selectedDepartmentId && obj.department_id !== selectedDepartmentId) {
            return false;
        }
        // Filter by division if selected
        if (selectedDivisionId && obj.division_id !== selectedDivisionId) {
            return false;
        }
        return true;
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

    console.log(divisions);



    const handlePerformaceReviewTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        console.log(e.target.value);
        const performanceReviewType = e.target.value;
        setPerformanceReviewType(performanceReviewType);
    };



    return (
        <AppLayout>
            <Head title="Plan Dashboard" />
            <div className="flex h-full flex-col gap-4 p-4">
                <h1 className="text-2xl font-bold">Review Approval</h1>

                {/* Five-Year Plan and Financial Year Dropdowns */}
                <div className="mb-4">
                    <h2 className="font-medium mb-2">Select Five-Year Plan and Financial Year</h2>
                    <div className="flex items-center gap-4">
                        {/* Five-Year Plan Dropdown */}
                        <div className="flex items-center gap-2">
                            <Label className="font-medium">Five-Year Plan:</Label>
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
                            <Label className="font-medium">Financial Year:</Label>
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







                         {/* Performance Review Type */}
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
                <div className="mb-4">
                    <h2 className="font-medium mb-2">Select Department and Division</h2>
                    <div className="flex items-center gap-4">
                        {/* Department Dropdown */}
                        <div className="flex items-center gap-2">
                            <Label className="font-medium">Department:</Label>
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
                        </div>

                        {/* Division Dropdown */}
                        {selectedDepartmentId && (
                            <div className="flex items-center gap-2">
                                <Label className="font-medium">Division:</Label>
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

                {/* Divisions List */}
                {divisions.length > 0 && (
                    <div className="mt-6 border rounded-lg overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Sl. No.
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Department / Departmental Divsion
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Division Name
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Submitted On
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {divisions.map((division) => (
                                    <tr key={division.division_id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {division.department.department_id}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {division.department.department_name}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {division.division_name}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {division.phone_no || 'N/A'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {division.email || 'N/A'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            <Link
                                                href={route('performance-objectives.review.approval', {
                                                    department_id: division.department.department_id,
                                                    division_id: division.division_id,
                                                    performanceReviewType: performanceReviewType,
                                                    plan_id: selectedPlanId,
                                                    financial_year_id: selectedFinancialYearId,
                                                    department_name: division.department.department_name,
                                                    division_name: division.division_name,
                                                    plan_name: fiveYearPlans.find(plan => plan.five_year_plan_id == selectedPlanId)?.five_year_plan_name,
                                                    financial_year: filteredFinancialYears.find(year => year.fiscal_year_id == selectedFinancialYearId)?.fiscal_year,
                                                })}
                                                className='text-indigo-500 underline'
                                            >
                                                Review 
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}