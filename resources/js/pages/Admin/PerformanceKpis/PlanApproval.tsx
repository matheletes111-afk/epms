import React, { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import axios from 'axios';

export default function PlanDashboard({
    fiveYearPlans = [],
    initialFinancialYears = [],
    prefilledDepartmentId,
    prefilledDivisionId,
    prefilledDepartmentName,
    prefilledDivisionName,
    divisions = [],
}) {
    const [selectedPlanId, setSelectedPlanId] = useState('');
    const [filteredFinancialYears, setFilteredFinancialYears] = useState(initialFinancialYears || []);
    const [selectedFinancialYearId, setSelectedFinancialYearId] = useState('');
    const [objectivesData, setObjectivesData] = useState([]);
    const [isLoading, setIsLoading] = useState({
        financialYears: false,
        objectives: false,
    });

    const handlePlanChange = async (e) => {
        const planId = e.target.value;
        setSelectedPlanId(planId);
        setSelectedFinancialYearId('');
        setObjectivesData([]);

        if (planId) {
            await fetchFilteredFinancialYears(planId);
        } else {
            setFilteredFinancialYears([]);
        }
    };

    const fetchFilteredFinancialYears = async (planId) => {
        setIsLoading(prev => ({ ...prev, financialYears: true }));
        try {
            const response = await axios.get(route('financial-years.by-plan', { planId }));
            setFilteredFinancialYears(response.data.data || []);
        } catch (error) {
            console.error('Error fetching financial years:', error);
            setFilteredFinancialYears([]);
        } finally {
            setIsLoading(prev => ({ ...prev, financialYears: false }));
        }
    };

    const handleFinancialYearChange = async (e) => {
        const financialYearId = e.target.value;
        setSelectedFinancialYearId(financialYearId);
        setObjectivesData([]);

        if (selectedPlanId && financialYearId) {
            await fetchObjectives(selectedPlanId, financialYearId);
        }
    };

    const fetchObjectives = async (planId, financialYearId) => {
        setIsLoading(prev => ({ ...prev, objectives: true }));
        try {
            const response = await axios.get(route('performance.objectives.by-plan-year', {
                planId,
                financial_year: financialYearId
            }));
            setObjectivesData(response.data.data || []);
        } catch (error) {
            console.error('Error fetching objectives:', error);
            setObjectivesData([]);
        } finally {
            setIsLoading(prev => ({ ...prev, objectives: false }));
        }
    };

    const filteredObjectives = objectivesData.filter(obj =>
        obj.department_id === prefilledDepartmentId && obj.division_id === prefilledDivisionId
    );

    return (
        <AppLayout>
            <Head title="Performance Plan View" />
            <div className="flex h-full flex-col gap-4 p-4">
                <h1 className="text-2xl font-bold">Performance Plan View</h1>

                <div className="bg-white p-4 rounded-lg shadow border space-y-6">
                    <div className="space-y-2">
                        <h2 className="font-medium text-gray-700">Select Five-Year Plan and Financial Year</h2>
                        <div className="flex flex-wrap items-center gap-4">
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

                    {/* Pre-filled Department and Division */}
                    <div className="space-y-2">
                        <h2 className="font-medium text-gray-700">Department and Division</h2>
                        <div className="flex flex-wrap items-center gap-4">
                            <div className="flex items-center gap-2">
                                <Label className="font-medium text-gray-800">Department:</Label>
                                <input
                                    type="text"
                                    className="border px-3 py-2 rounded-md w-[300px] bg-gray-100"
                                    value={prefilledDepartmentName || 'N/A'}
                                    readOnly
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <Label className="font-medium text-gray-800">Division:</Label>
                                <input
                                    type="text"
                                    className="border px-3 py-2 rounded-md w-[300px] bg-gray-100"
                                    value={prefilledDivisionName || 'N/A'}
                                    readOnly
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Table */}
                <div className="mt-6 border rounded-lg overflow-hidden">
                    <h2 className="text-lg font-semibold mb-2 px-4 pt-4">Approval Actions</h2>
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sl. No.</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Level</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {/* Department Level Row */}
                            {prefilledDepartmentId && (
                                <tr>
                                    <td className="px-6 py-4 text-sm text-gray-900">1</td>
                                    <td className="px-6 py-4 text-sm text-gray-900">{prefilledDepartmentName}</td>
                                    <td className="px-6 py-4 text-sm text-gray-900">
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                            Department Level
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-indigo-600">
                                        <Link
                                            href={route('performance-objectives.approval', {
                                                department_id: prefilledDepartmentId,
                                                division_id: 0, // Passing 0 or a dummy value since backend ignores it
                                                plan_id: selectedPlanId,
                                                financial_year_id: selectedFinancialYearId,
                                                department_name: prefilledDepartmentName,
                                                division_name: 'All Divisions',
                                                plan_name: fiveYearPlans.find(plan => plan.five_year_plan_id == selectedPlanId)?.five_year_plan_name,
                                                financial_year: filteredFinancialYears.find(year => year.fiscal_year_id == selectedFinancialYearId)?.fiscal_year,
                                            })}
                                            className={`underline ${(!selectedPlanId || !selectedFinancialYearId) ? 'pointer-events-none opacity-50' : ''}`}
                                        >
                                            Review Department Plan
                                        </Link>
                                    </td>
                                </tr>
                            )}
                            
                            {/* Division Level Rows (Kept for future conditional use) */}
                            {false && divisions.length > 0 && divisions.map((div, index) => (
                                <tr key={div.division_id}>
                                    <td className="px-6 py-4 text-sm text-gray-900">{(prefilledDepartmentId ? 1 : 0) + index + 1}</td>
                                    <td className="px-6 py-4 text-sm text-gray-900">{div.department?.department_name}</td>
                                    <td className="px-6 py-4 text-sm text-gray-900">
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                            Division: {div.division_name}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-indigo-600">
                                        <Link
                                            href={route('performance-objectives.approval', {
                                                department_id: div.department.department_id,
                                                division_id: div.division_id,
                                                plan_id: selectedPlanId,
                                                financial_year_id: selectedFinancialYearId,
                                                department_name: div.department.department_name,
                                                division_name: div.division_name,
                                                plan_name: fiveYearPlans.find(plan => plan.five_year_plan_id == selectedPlanId)?.five_year_plan_name,
                                                financial_year: filteredFinancialYears.find(year => year.fiscal_year_id == selectedFinancialYearId)?.fiscal_year,
                                            })}
                                            className={`underline ${(!selectedPlanId || !selectedFinancialYearId) ? 'pointer-events-none opacity-50' : ''}`}
                                        >
                                            Review Division Plan
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
