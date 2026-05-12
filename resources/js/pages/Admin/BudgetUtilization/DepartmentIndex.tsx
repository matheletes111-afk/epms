import AppLayout from '@/layouts/app-layout';
import { Head, usePage, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { useState, useEffect } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Budget Management',
        href: '/budget',
    },
    {
        title: 'Department Budget Utilization',
        href: '/department-budget-utilization',
    },
];

interface FinancialYear {
    fiscal_year_id: number;
    fiscal_year: string;
}

interface Department {
    department_id: number;
    department_name: string;
}

interface UtilizationData {
    sl_no: number;
    department_id: number;
    department_name: string;
    division_id: number;
    division_name: string;
    current_budget: number;
    capital_budget: number;
    total_budget: number;
    current_utilized: number;
    capital_utilized: number;
    total_utilized: number;
    utilization_percentage: number;
}

interface DepartmentBudgetUtilizationProps {
    utilizationData: UtilizationData[];
    financialYears: FinancialYear[];
    departments: Department[];
    selectedFinancialYearId: number | null;
    selectedDepartmentId: number | null;
}

export default function DepartmentBudgetUtilizationIndex({ 
    utilizationData, 
    financialYears, 
    departments,
    selectedFinancialYearId,
    selectedDepartmentId
}: DepartmentBudgetUtilizationProps) {
    const [selectedYear, setSelectedYear] = useState<number | ''>(selectedFinancialYearId || '');
    const [selectedDepartment, setSelectedDepartment] = useState<number | ''>(selectedDepartmentId || '');
    const [filteredData, setFilteredData] = useState<UtilizationData[]>(utilizationData);

    useEffect(() => {
        // In a real application, you would fetch filtered data from the server
        // For now, we'll use client-side filtering
        let filtered = utilizationData;

        if (selectedYear) {
            // This would typically be done server-side
            // For client-side, we need to include year in the data or refetch
            filtered = filtered.filter(item => true); // Placeholder
        }

        if (selectedDepartment) {
            filtered = filtered.filter(item => item.department_id === selectedDepartment);
        }

        setFilteredData(filtered);
    }, [selectedYear, selectedDepartment, utilizationData]);

    const handleExport = () => {
        const params = new URLSearchParams();
        if (selectedYear) {
            params.append('financial_year_id', selectedYear.toString());
        }
        if (selectedDepartment) {
            params.append('department_id', selectedDepartment.toString());
        }
        
        window.location.href = `/department-budget-utilization/export?${params.toString()}`;
    };

    const handleFilter = () => {
        // This would typically trigger a server-side request
        // For now, we'll use client-side filtering as above
        const params = new URLSearchParams();
        if (selectedYear) {
            params.append('financial_year_id', selectedYear.toString());
        }
        if (selectedDepartment) {
            params.append('department_id', selectedDepartment.toString());
        }
        
        window.location.href = `/department-budget-utilization?${params.toString()}`;
    };

    const getUtilizationClass = (percentage: number) => {
        if (percentage >= 80) return 'text-green-600 font-bold';
        if (percentage >= 60) return 'text-yellow-600 font-bold';
        if (percentage >= 40) return 'text-orange-600 font-bold';
        return 'text-red-600 font-bold';
    };

    // Calculate totals
    const totals = filteredData.reduce((acc, item) => ({
        current_budget: acc.current_budget + item.current_budget,
        capital_budget: acc.capital_budget + item.capital_budget,
        total_budget: acc.total_budget + item.total_budget,
        current_utilized: acc.current_utilized + item.current_utilized,
        capital_utilized: acc.capital_utilized + item.capital_utilized,
        total_utilized: acc.total_utilized + item.total_utilized,
    }), {
        current_budget: 0,
        capital_budget: 0,
        total_budget: 0,
        current_utilized: 0,
        capital_utilized: 0,
        total_utilized: 0,
    });

    const totalUtilizationPercentage = totals.total_budget > 0 
        ? (totals.total_utilized / totals.total_budget) * 100 
        : 0;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Status of Budget utilization by Department / Departmental Division" />
            <div className="p-6">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h1 className="text-2xl font-bold text-gray-800">Status of Budget utilization by Department / Departmental Division</h1>
                            <button
                                onClick={handleExport}
                                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 flex items-center"
                            >
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Export to Excel
                            </button>
                        </div>

                        {/* Filters */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Financial Year
                                </label>
                                <select
                                    value={selectedYear}
                                    onChange={(e) => setSelectedYear(e.target.value ? parseInt(e.target.value) : '')}
                                    className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                                >
                                    <option value="">All Financial Years</option>
                                    {financialYears.map((fy) => (
                                        <option key={fy.fiscal_year_id} value={fy.fiscal_year_id}>
                                            {fy.fiscal_year}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Department
                                </label>
                                <select
                                    value={selectedDepartment}
                                    onChange={(e) => setSelectedDepartment(e.target.value ? parseInt(e.target.value) : '')}
                                    className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                                >
                                    <option value="">All Departments</option>
                                    {departments.map((dept) => (
                                        <option key={dept.department_id} value={dept.department_id}>
                                            {dept.department_name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex items-end">
                                <button
                                    onClick={handleFilter}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    Apply Filters
                                </button>
                            </div>
                        </div>

                        {/* Summary */}
                        <div className="bg-blue-50 p-4 rounded-lg mb-6">
                            <h3 className="text-sm font-medium text-blue-800 mb-2">Summary</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-blue-700">
                                <div>
                                    <span className="font-semibold">Total Departments: </span>
                                    {new Set(filteredData.map(item => item.department_id)).size}
                                </div>
                                <div>
                                    <span className="font-semibold">Total Budget: </span>
                                    {totals.total_budget.toLocaleString('en-US', {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })}
                                </div>
                                <div>
                                    <span className="font-semibold">Total Utilized: </span>
                                    {totals.total_utilized.toLocaleString('en-US', {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })}
                                </div>
                                <div>
                                    <span className="font-semibold">Overall Utilization: </span>
                                    <span className={getUtilizationClass(totalUtilizationPercentage)}>
                                        {totalUtilizationPercentage.toFixed(2)}%
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Budget Utilization Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse border border-gray-300">
                                <thead>
                                    <tr className="bg-gray-800 text-white">
                                        <th className="border border-gray-300 px-4 py-3 text-left font-medium">SI. No.</th>
                                        <th className="border border-gray-300 px-4 py-3 text-left font-medium">Department / Departmental Division</th>
                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium" colSpan={3}>Approved Budget</th>
                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium" colSpan={2}>Budget Utilized</th>
                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium">Budget Utilization in Percentage</th>
                                    </tr>
                                    <tr className="bg-gray-800 text-white">
                                        <th className="border border-gray-300 px-4 py-3"></th>
                                        <th className="border border-gray-300 px-4 py-3"></th>
                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium">Current</th>
                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium">Capital</th>
                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium">Total</th>
                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium">Current</th>
                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium">Capital</th>
                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium">Total</th>
                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredData.map((item, index) => (
                                        <tr key={index} className="hover:bg-gray-50">
                                            <td className="border border-gray-300 px-4 py-3 text-center">{item.sl_no}</td>
                                            <td className="border border-gray-300 px-4 py-3 font-medium">
                                                {item.division_name 
                                                    ? `${item.department_name} - ${item.division_name}`
                                                    : item.department_name
                                                }
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {item.current_budget.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {item.capital_budget.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right font-semibold bg-gray-50">
                                                {item.total_budget.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {item.current_utilized.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {item.capital_utilized.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right font-semibold bg-gray-50">
                                                {item.total_utilized.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className={`border border-gray-300 px-4 py-3 text-right font-semibold ${getUtilizationClass(item.utilization_percentage)}`}>
                                                {item.utilization_percentage.toFixed(2)}%
                                            </td>
                                        </tr>
                                    ))}
                                    
                                    {/* Total Row */}
                                    {filteredData.length > 0 && (
                                        <tr className="bg-gray-100 font-bold">
                                            <td className="border border-gray-300 px-4 py-3 text-center" colSpan={2}>Total</td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {totals.current_budget.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {totals.capital_budget.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {totals.total_budget.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {totals.current_utilized.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {totals.capital_utilized.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {totals.total_utilized.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className={`border border-gray-300 px-4 py-3 text-right ${getUtilizationClass(totalUtilizationPercentage)}`}>
                                                {totalUtilizationPercentage.toFixed(2)}%
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {filteredData.length === 0 && (
                            <div className="text-center py-8 text-gray-500">
                                No budget utilization data available for the selected criteria.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}