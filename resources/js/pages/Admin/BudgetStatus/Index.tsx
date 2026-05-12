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
        title: 'Overall Budget Status',
        href: '/budget-status',
    },
];

interface FinancialYear {
    fiscal_year_id: number;
    fiscal_year: string;
}

interface BudgetStatusItem {
    financial_year: string;
    current_budget: number;
    capital_budget: number;
    total_budget: number;
    current_utilized: number;
    capital_utilized: number;
    total_utilized: number;
    utilization_percentage: number;
}

interface BudgetStatusProps {
    budgetStatus: BudgetStatusItem[];
    financialYears: FinancialYear[];
    selectedFinancialYearId: number | null;
}

export default function BudgetStatusIndex({ 
    budgetStatus, 
    financialYears, 
    selectedFinancialYearId 
}: BudgetStatusProps) {
    const [selectedYear, setSelectedYear] = useState<number | ''>(selectedFinancialYearId || '');
    const [filteredData, setFilteredData] = useState<BudgetStatusItem[]>(budgetStatus);

    useEffect(() => {
        if (selectedYear) {
            // Filter data based on selected year
            const filtered = budgetStatus.filter(item => {
                const year = financialYears.find(fy => fy.fiscal_year_id === selectedYear);
                return year ? item.financial_year === year.fiscal_year : false;
            });
            setFilteredData(filtered);
        } else {
            setFilteredData(budgetStatus);
        }
    }, [selectedYear, budgetStatus, financialYears]);

    const handleExport = () => {
        const params = new URLSearchParams();
        if (selectedYear) {
            params.append('financial_year_id', selectedYear.toString());
        }
        
        window.location.href = `/budget-status/export?${params.toString()}`;
    };

    const getUtilizationClass = (percentage: number) => {
        if (percentage >= 80) return 'text-green-600 font-bold';
        if (percentage >= 60) return 'text-yellow-600 font-bold';
        if (percentage >= 40) return 'text-orange-600 font-bold';
        return 'text-red-600 font-bold';
    };

    // Calculate grand totals
    const grandTotals = filteredData.reduce((totals, item) => ({
        current_budget: totals.current_budget + item.current_budget,
        capital_budget: totals.capital_budget + item.capital_budget,
        total_budget: totals.total_budget + item.total_budget,
        current_utilized: totals.current_utilized + item.current_utilized,
        capital_utilized: totals.capital_utilized + item.capital_utilized,
        total_utilized: totals.total_utilized + item.total_utilized,
    }), {
        current_budget: 0,
        capital_budget: 0,
        total_budget: 0,
        current_utilized: 0,
        capital_utilized: 0,
        total_utilized: 0,
    });

    const grandUtilizationPercentage = grandTotals.total_budget > 0 
        ? (grandTotals.total_utilized / grandTotals.total_budget) * 100 
        : 0;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Overall Budget Status" />
            <div className="p-6">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h1 className="text-2xl font-bold text-gray-800">Overall Budget Status</h1>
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
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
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

                            <div className="bg-blue-50 p-4 rounded-lg">
                                <h3 className="text-sm font-medium text-blue-800 mb-2">Summary</h3>
                                <p className="text-sm text-blue-700">
                                    Showing {filteredData.length} financial year(s) • 
                                    Total Budget: {grandTotals.total_budget.toLocaleString('en-US', {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })} • 
                                    Utilization: {grandUtilizationPercentage.toFixed(2)}%
                                </p>
                            </div>
                        </div>

                        {/* Budget Status Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse border border-gray-300">
                                <thead>
                                    <tr className="bg-gray-800 text-white">
                                        <th className="border border-gray-300 px-4 py-3 text-left font-medium">
                                            Financial Year
                                        </th>
                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium" colSpan={3}>
                                            Approved Budget
                                        </th>
                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium" colSpan={3}>
                                            Budget Utilized
                                        </th>
                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium">
                                            Utilization %
                                        </th>
                                    </tr>
                                    <tr className="bg-gray-800 text-white">
                                        <th className="border border-gray-300 px-4 py-3 text-left font-medium"></th>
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
                                            <td className="border border-gray-300 px-4 py-3 font-medium">
                                                {item.financial_year}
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
                                    
                                    {/* Grand Total Row */}
                                    {filteredData.length > 1 && (
                                        <tr className="bg-gray-100 font-bold">
                                            <td className="border border-gray-300 px-4 py-3">Grand Total</td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {grandTotals.current_budget.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {grandTotals.capital_budget.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {grandTotals.total_budget.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {grandTotals.current_utilized.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {grandTotals.capital_utilized.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className="border border-gray-300 px-4 py-3 text-right">
                                                {grandTotals.total_utilized.toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </td>
                                            <td className={`border border-gray-300 px-4 py-3 text-right ${getUtilizationClass(grandUtilizationPercentage)}`}>
                                                {grandUtilizationPercentage.toFixed(2)}%
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {filteredData.length === 0 && (
                            <div className="text-center py-8 text-gray-500">
                                No budget data available for the selected criteria.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}