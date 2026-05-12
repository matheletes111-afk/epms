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
        title: 'Add Budget',
        href: '/budget/create',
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
    fiscal_year_id: number; // Changed from financial_year_id
    fiscal_year: string;    // Changed from financial_year_name
}

interface BudgetEntry {
    department_id: number | '';
    division_id: number | '';
    financial_year_id: number | '';
    current_budget: number | '';
    capital_budget: number | '';
    total_budget: number | '';
    remarks: string;
}

interface BudgetCreateProps {
    departments: Department[];
    divisions: Division[];
    financialYears: FinancialYear[]; // This now has fiscal_year_id and fiscal_year
    currentFiscalYearId: number | null;
}

export default function BudgetCreate({ 
    departments, 
    divisions, 
    financialYears, 
    currentFiscalYearId 
}: BudgetCreateProps) {
    const [selectedFinancialYear, setSelectedFinancialYear] = useState<number>(currentFiscalYearId || '');
    const [budgetEntries, setBudgetEntries] = useState<BudgetEntry[]>([]);

    const { data, setData, post, processing, errors, reset } = useForm({
        financial_year_id: selectedFinancialYear,
        budgets: budgetEntries
    });

    // Initialize budget entries when departments are loaded
    useEffect(() => {
        if (departments.length > 0 && selectedFinancialYear) {
            const initialEntries = departments.map(dept => ({
                department_id: dept.department_id,
                division_id: '',
                financial_year_id: selectedFinancialYear,
                current_budget: '',
                capital_budget: '',
                total_budget: 0,
                remarks: '',
            }));
            setBudgetEntries(initialEntries);
        }
    }, [departments, selectedFinancialYear]);

    const updateBudgetEntry = (index: number, field: keyof BudgetEntry, value: any) => {
        const newEntries = [...budgetEntries];
        newEntries[index] = { ...newEntries[index], [field]: value };
        
        // Auto-calculate total if current_budget or capital_budget is updated
        if (field === 'current_budget' || field === 'capital_budget') {
            const current = typeof newEntries[index].current_budget === 'string' 
                ? parseFloat(newEntries[index].current_budget as string) || 0 
                : newEntries[index].current_budget;
            
            const capital = typeof newEntries[index].capital_budget === 'string' 
                ? parseFloat(newEntries[index].capital_budget as string) || 0 
                : newEntries[index].capital_budget;
            
            newEntries[index].total_budget = current + capital;
        }
        
        setBudgetEntries(newEntries);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Prepare data for submission
        const validBudgets = budgetEntries
            .filter(entry => entry.department_id !== '')
            .map(entry => ({
                department_id: entry.department_id,
                division_id: entry.division_id,
                financial_year_id: selectedFinancialYear,
                current_budget: typeof entry.current_budget === 'string' ? parseFloat(entry.current_budget) || 0 : entry.current_budget,
                capital_budget: typeof entry.capital_budget === 'string' ? parseFloat(entry.capital_budget) || 0 : entry.capital_budget,
                remarks: entry.remarks
            }));
        
        setData({
            financial_year_id: selectedFinancialYear,
            budgets: validBudgets
        });
        
        post('/budget', {
            onSuccess: () => {
                alert('Budget saved successfully!');
                // Reset form
                setSelectedFinancialYear(currentFiscalYearId || '');
            },
            onError: (errors) => {
                console.error('Error saving budget:', errors);
                alert('Error saving budget. Please check the form and try again.');
            }
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Budget Update" />
            <div className="p-6">
                <div className="max-w-6xl mx-auto">
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h1 className="text-2xl font-bold text-gray-800 mb-6">Budget Update</h1>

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
                                            {fy.fiscal_year} {/* Changed from financial_year_name to fiscal_year */}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Budget Table */}
                            {selectedFinancialYear && (
                                <div className="mb-6">
                                    <div className="overflow-x-auto">
                                        <table className="w-full border-collapse border border-gray-300">
                                            <thead>
                                                <tr className="bg-gray-800 text-white">
                                                    <th className="border border-gray-300 px-4 py-3 text-left font-medium">
                                                        Department / Departmental - Division
                                                    </th>
                                                    <th className="border border-gray-300 px-4 py-3 text-center font-medium">
                                                        Current Budget
                                                    </th>
                                                    <th className="border border-gray-300 px-4 py-3 text-center font-medium">
                                                        Capital Budget
                                                    </th>
                                                    <th className="border border-gray-300 px-4 py-3 text-center font-medium">
                                                        Total
                                                    </th>
                                                    <th className="border border-gray-300 px-4 py-3 text-center font-medium">
                                                        Remarks
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {budgetEntries.map((entry, index) => (
                                                    <tr key={index} className="hover:bg-gray-50">
                                                        <td className="border border-gray-300 px-4 py-3 font-medium">
                                                            {departments.find(d => d.department_id === entry.department_id)?.department_name}
                                                        </td>
                                                        <td className="border border-gray-300 px-4 py-3">
                                                            <input
                                                                type="number"
                                                                step="0.01"
                                                                min="0"
                                                                value={entry.current_budget}
                                                                onChange={(e) => updateBudgetEntry(index, 'current_budget', e.target.value)}
                                                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                                placeholder="0.00"
                                                                required
                                                            />
                                                        </td>
                                                        <td className="border border-gray-300 px-4 py-3">
                                                            <input
                                                                type="number"
                                                                step="0.01"
                                                                min="0"
                                                                value={entry.capital_budget}
                                                                onChange={(e) => updateBudgetEntry(index, 'capital_budget', e.target.value)}
                                                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                                placeholder="0.00"
                                                                required
                                                            />
                                                        </td>
                                                        <td className="border border-gray-300 px-4 py-3 text-center font-semibold bg-gray-100">
                                                            {typeof entry.total_budget === 'number' 
                                                                ? entry.total_budget.toLocaleString('en-US', {
                                                                    minimumFractionDigits: 2,
                                                                    maximumFractionDigits: 2
                                                                })
                                                                : '0.00'
                                                            }
                                                        </td>
                                                        <td className="border border-gray-300 px-4 py-3">
                                                            <input
                                                                type="text"
                                                                value={entry.remarks}
                                                                onChange={(e) => updateBudgetEntry(index, 'remarks', e.target.value)}
                                                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                                placeholder="Optional remarks..."
                                                            />
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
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
                                    disabled={processing || !selectedFinancialYear}
                                    className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {processing ? 'Saving...' : 'Save Budget'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}