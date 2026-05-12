import AppLayout from '@/layouts/app-layout';
import { Head, useForm, usePage } from '@inertiajs/react';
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
        title: 'Update Budget Utilization',
        href: '/budget-utilization/create',
    },
];

interface Department {
    department_id: number;
    department_name: string;
}

interface Division {
    division_id: number;
    division_name: string;
}

interface FinancialYear {
    fiscal_year_id: number;
    fiscal_year: string;
}

interface BudgetUpdate {
    budget_update_id: number;
    department_id: number;
    division_id: number;
    department: Department;
    division: Division;
    current_budget: number;
    capital_budget: number;
    total_budget: number;
    utilizations: BudgetUtilization[];
}

interface BudgetUtilization {
    budget_utilization_id?: number;
    current_budget_utilized: number;
    capital_budget_utilized: number;
    total_budget_utilized: number;
    utilization_date: string;
    remarks: string;
}

interface BudgetUtilizationCreateProps {
    budgets: BudgetUpdate[];
    financialYears: FinancialYear[];
    currentFiscalYearId: number | null;
}

export default function BudgetUtilizationCreate({ 
    budgets, 
    financialYears, 
    currentFiscalYearId 
}: BudgetUtilizationCreateProps) {
    const [selectedFinancialYear, setSelectedFinancialYear] = useState<number>(currentFiscalYearId || '');
    const [utilizationDate, setUtilizationDate] = useState<string>('');
    const [budgetData, setBudgetData] = useState<BudgetUpdate[]>([]);

    const { data, setData, post, processing, errors, reset } = useForm({
        financial_year_id: selectedFinancialYear,
        utilization_date: utilizationDate,
        utilizations: [] as any[]
    });

    // Load budgets when fiscal year changes
    useEffect(() => {
        if (selectedFinancialYear) {
            fetch(`/budget-utilization/budgets?financial_year_id=${selectedFinancialYear}`)
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        setBudgetData(data.data);
                    }
                })
                .catch(error => console.error('Error fetching budgets:', error));
        }
    }, [selectedFinancialYear]);

    const updateUtilization = (index: number, field: string, value: any) => {
        const newBudgetData = [...budgetData];
        
        // Initialize utilizations array if it doesn't exist
        if (!newBudgetData[index].utilizations) {
            newBudgetData[index].utilizations = [];
        }
        
        // Initialize first utilization object if it doesn't exist
        if (newBudgetData[index].utilizations.length === 0) {
            newBudgetData[index].utilizations.push({
                current_budget_utilized: 0,
                capital_budget_utilized: 0,
                total_budget_utilized: 0,
                utilization_date: utilizationDate,
                remarks: ''
            });
        }
        
        newBudgetData[index].utilizations[0] = {
            ...newBudgetData[index].utilizations[0],
            [field]: value
        };

        // Auto-calculate total
        if (field === 'current_budget_utilized' || field === 'capital_budget_utilized') {
            const current = typeof newBudgetData[index].utilizations[0].current_budget_utilized === 'string' 
                ? parseFloat(newBudgetData[index].utilizations[0].current_budget_utilized) || 0 
                : newBudgetData[index].utilizations[0].current_budget_utilized;
            
            const capital = typeof newBudgetData[index].utilizations[0].capital_budget_utilized === 'string' 
                ? parseFloat(newBudgetData[index].utilizations[0].capital_budget_utilized) || 0 
                : newBudgetData[index].utilizations[0].capital_budget_utilized;
            
            newBudgetData[index].utilizations[0].total_budget_utilized = current + capital;
        }

        setBudgetData(newBudgetData);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Prepare data for submission
        const utilizations = budgetData.map(budget => ({
            budget_update_id: budget.budget_update_id,
            current_budget_utilized: budget.utilizations?.[0]?.current_budget_utilized || 0,
            capital_budget_utilized: budget.utilizations?.[0]?.capital_budget_utilized || 0,
            remarks: budget.utilizations?.[0]?.remarks || ''
        }));

        setData({
            financial_year_id: selectedFinancialYear,
            utilization_date: utilizationDate,
            utilizations: utilizations
        });

        post('/budget-utilization', {
            onSuccess: () => {
                alert('Budget utilization saved successfully!');
                // Reset form
                setUtilizationDate('');
            },
            onError: (errors) => {
                console.error('Error saving budget utilization:', errors);
                alert('Error saving budget utilization. Please check the form and try again.');
            }
        });
    };

    // Calculate totals - FIXED: Properly sum numbers instead of concatenating strings
    const totalApprovedCurrent = budgetData.reduce((sum, budget) => sum + (parseFloat(budget.current_budget) || 0), 0);
    const totalApprovedCapital = budgetData.reduce((sum, budget) => sum + (parseFloat(budget.capital_budget) || 0), 0);
    const totalApproved = totalApprovedCurrent + totalApprovedCapital;

    const totalUtilizedCurrent = budgetData.reduce((sum, budget) => {
        const utilized = budget.utilizations?.[0]?.current_budget_utilized || 0;
        return sum + (typeof utilized === 'string' ? parseFloat(utilized) || 0 : utilized);
    }, 0);

    const totalUtilizedCapital = budgetData.reduce((sum, budget) => {
        const utilized = budget.utilizations?.[0]?.capital_budget_utilized || 0;
        return sum + (typeof utilized === 'string' ? parseFloat(utilized) || 0 : utilized);
    }, 0);

    const totalUtilized = totalUtilizedCurrent + totalUtilizedCapital;

    // Format date for display (dd/mm/yyyy)
    const formatDate = (dateString: string) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Update Budget Utilization" />
            <div className="p-6">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h1 className="text-2xl font-bold text-gray-800 mb-6">Update Budget Utilization</h1>

                        <form onSubmit={handleSubmit}>
                            {/* Fiscal Year Selection */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Fiscal Year *
                                </label>
                                <select
                                    value={selectedFinancialYear}
                                    onChange={(e) => setSelectedFinancialYear(Number(e.target.value))}
                                    className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full max-w-xs"
                                    required
                                >
                                    <option value="">Select Fiscal Year</option>
                                    {financialYears.map((fy) => (
                                        <option key={fy.fiscal_year_id} value={fy.fiscal_year_id}>
                                            {fy.fiscal_year}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Budget Utilization Table */}
                            {selectedFinancialYear && budgetData.length > 0 && (
                                <>
                                    <div className="mb-6">
                                        <div className="overflow-x-auto">
                                            <table className="w-full border-collapse border border-gray-300">
                                                <thead>
                                                    <tr className="bg-gray-800 text-white">
                                                        <th className="border border-gray-300 px-4 py-3 text-left font-medium" rowSpan={2}>
                                                            Department / Departmental - Division
                                                        </th>
                                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium" colSpan={3}>
                                                            Approved Budget
                                                        </th>
                                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium" colSpan={3}>
                                                            Budget Utilized
                                                        </th>
                                                    </tr>
                                                    <tr className="bg-gray-800 text-white">
                                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium">Current</th>
                                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium">Capital</th>
                                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium">Total</th>
                                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium">Current</th>
                                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium">Capital</th>
                                                        <th className="border border-gray-300 px-4 py-3 text-center font-medium">Total</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {budgetData.map((budget, index) => {
                                                        const utilization = budget.utilizations?.[0] || {
                                                            current_budget_utilized: 0,
                                                            capital_budget_utilized: 0,
                                                            total_budget_utilized: 0
                                                        };

                                                        return (
                                                            <tr key={index} className="hover:bg-gray-50">
                                                                <td className="border border-gray-300 px-4 py-3 font-medium">
                                                                    {budget.department.department_name}
                                                                    {budget.division && ` - ${budget.division.division_name}`}
                                                                </td>
                                                                <td className="border border-gray-300 px-4 py-3 text-right bg-gray-50">
                                                                    {parseFloat(budget.current_budget || 0).toLocaleString('en-US', {
                                                                        minimumFractionDigits: 2,
                                                                        maximumFractionDigits: 2
                                                                    })}
                                                                </td>
                                                                <td className="border border-gray-300 px-4 py-3 text-right bg-gray-50">
                                                                    {parseFloat(budget.capital_budget || 0).toLocaleString('en-US', {
                                                                        minimumFractionDigits: 2,
                                                                        maximumFractionDigits: 2
                                                                    })}
                                                                </td>
                                                                <td className="border border-gray-300 px-4 py-3 text-right bg-gray-50 font-semibold">
                                                                    {parseFloat(budget.total_budget || 0).toLocaleString('en-US', {
                                                                        minimumFractionDigits: 2,
                                                                        maximumFractionDigits: 2
                                                                    })}
                                                                </td>
                                                                <td className="border border-gray-300 px-4 py-3">
                                                                    <input
                                                                        type="number"
                                                                        step="0.01"
                                                                        min="0"
                                                                        max={budget.current_budget}
                                                                        value={utilization.current_budget_utilized}
                                                                        onChange={(e) => updateUtilization(index, 'current_budget_utilized', e.target.value)}
                                                                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
                                                                        placeholder="0.00"
                                                                        required
                                                                    />
                                                                </td>
                                                                <td className="border border-gray-300 px-4 py-3">
                                                                    <input
                                                                        type="number"
                                                                        step="0.01"
                                                                        min="0"
                                                                        max={budget.capital_budget}
                                                                        value={utilization.capital_budget_utilized}
                                                                        onChange={(e) => updateUtilization(index, 'capital_budget_utilized', e.target.value)}
                                                                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
                                                                        placeholder="0.00"
                                                                        required
                                                                    />
                                                                </td>
                                                                <td className="border border-gray-300 px-4 py-3 text-right font-semibold bg-gray-100">
                                                                    {utilization.total_budget_utilized.toLocaleString('en-US', {
                                                                        minimumFractionDigits: 2,
                                                                        maximumFractionDigits: 2
                                                                    })}
                                                                </td>
                                                            </tr>
                                                        );
                                                    })}
                                                    {/* Total Row */}
                                                    <tr className="bg-gray-100 font-bold">
                                                        <td className="border border-gray-300 px-4 py-3">Total</td>
                                                        <td className="border border-gray-300 px-4 py-3 text-right">
                                                            {totalApprovedCurrent.toLocaleString('en-US', {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2
                                                            })}
                                                        </td>
                                                        <td className="border border-gray-300 px-4 py-3 text-right">
                                                            {totalApprovedCapital.toLocaleString('en-US', {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2
                                                            })}
                                                        </td>
                                                        <td className="border border-gray-300 px-4 py-3 text-right">
                                                            {totalApproved.toLocaleString('en-US', {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2
                                                            })}
                                                        </td>
                                                        <td className="border border-gray-300 px-4 py-3 text-right">
                                                            {totalUtilizedCurrent.toLocaleString('en-US', {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2
                                                            })}
                                                        </td>
                                                        <td className="border border-gray-300 px-4 py-3 text-right">
                                                            {totalUtilizedCapital.toLocaleString('en-US', {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2
                                                            })}
                                                        </td>
                                                        <td className="border border-gray-300 px-4 py-3 text-right">
                                                            {totalUtilized.toLocaleString('en-US', {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2
                                                            })}
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    {/* Utilization Date */}
                                    <div className="mb-6">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Utilization Date *
                                        </label>
                                        <input
                                            type="date"
                                            value={utilizationDate}
                                            onChange={(e) => setUtilizationDate(e.target.value)}
                                            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full max-w-xs"
                                            required
                                        />
                                        {utilizationDate && (
                                            <p className="text-sm text-gray-500 mt-1">
                                                {formatDate(utilizationDate)}
                                            </p>
                                        )}
                                    </div>
                                </>
                            )}

                            {/* Action Buttons */}
                            <div className="flex justify-end space-x-3">
                                <button
                                    type="button"
                                    className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing || !selectedFinancialYear || !utilizationDate}
                                    className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {processing ? 'Saving...' : 'Save Utilization'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}