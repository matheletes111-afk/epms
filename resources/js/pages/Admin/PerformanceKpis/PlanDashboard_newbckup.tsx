import React, { useState, useMemo, useEffect } from 'react';
import { Head, Link, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Plus, Pencil, Trash, Loader2 } from 'lucide-react';
import axios from 'axios';


interface TableProps {
    columns: string[];
    rows: Record<string, any>[];
    onEdit?: (id: number) => void;
    onDelete?: (id: number) => void;
    isLoading?: boolean;
}

const Table: React.FC<TableProps> = ({ columns, rows, onEdit, onDelete, isLoading }) => (
    <div className="overflow-x-auto border rounded-lg">
        <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-100">
                <tr>
                    {columns.map((col) => (
                        <th key={col} className="px-4 py-2 font-semibold border-b">{col}</th>
                    ))}
                    {(onEdit || onDelete) && <th className="px-4 py-2 font-semibold border-b">Actions</th>}
                </tr>
            </thead>
            <tbody>
                {isLoading ? (
                    <tr>
                        <td colSpan={columns.length + ((onEdit || onDelete) ? 1 : 0)} className="px-4 py-6 text-center">
                            <div className="flex justify-center">
                                <Loader2 className="w-6 h-6 animate-spin" />
                            </div>
                        </td>
                    </tr>
                ) : rows.length > 0 ? (
                    rows.map((row, i) => (
                        <tr key={i} className="border-b hover:bg-gray-50">
                            {columns.map((col) => (
                                <td key={col} className="px-4 py-2 whitespace-pre-wrap break-words">
                                    {row[col] ?? '-'}
                                </td>
                            ))}
                            {(onEdit || onDelete) && (
                                <td className="px-4 py-2">
                                    <div className="flex gap-2">
                                        {onEdit && (
                                            <Button variant="ghost" size="sm" onClick={() => onEdit(row.id)}>
                                                <Pencil className="w-4 h-4" />
                                            </Button>
                                        )}
                                        {onDelete && (
                                            <Button variant="ghost" size="sm" onClick={() => onDelete(row.id)} className="text-red-500">
                                                <Trash className="w-4 h-4" />
                                            </Button>
                                        )}
                                    </div>
                                </td>
                            )}
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan={columns.length + ((onEdit || onDelete) ? 1 : 0)} className="px-4 py-6 text-center text-gray-500">
                            No records found
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
    </div>
);

interface FilterOptions {
    planId?: string;
    fiscalYearId?: string;
    departmentId?: string;
    divisionId?: string;
}

export default function PlanDashboard() {
    const { props } = usePage();
    const {
        tab: initialTab = 'objectives',
        objectives = [],
        keyResults = [],
        kpis = [],
        filters: initialFilters = {},
        fiveYearPlans = [],
        departments = [],
        divisions = [],
        hasFilters = false
    } = props;

    const [activeTab, setActiveTab] = useState(initialTab);
    const [filters, setFilters] = useState({
        planId: initialFilters.planId || '',
        fiscalYearId: initialFilters.fiscalYearId || '',
        departmentId: initialFilters.departmentId || '',
        divisionId: initialFilters.divisionId || ''
    });

    const [isLoading, setIsLoading] = useState(false);
    const [filtersApplied, setFiltersApplied] = useState(hasFilters);
    const [financialYears, setFinancialYears] = useState([]);
    const [isLoadingYears, setIsLoadingYears] = useState(false);
    const [divisionsData, setDivisionsData] = useState([]);
    const [isLoadingDivisions, setIsLoadingDivisions] = useState(false);

    useEffect(() => {
        const fetchDivisions = async () => {
            if (!filters.departmentId) {
                setDivisionsData([]);
                return;
            }

            setIsLoadingDivisions(true);
            try {
                const response = await axios.get(route('divisions.by-department', {
                    departmentId: filters.departmentId
                }));

                if (response.data.success) {
                    setDivisionsData(response.data.data);
                } else {
                    console.error('Error fetching divisions:', response.data.message);
                    setDivisionsData([]);
                }
            } catch (error) {
                console.error('Error fetching divisions:', error);
                setDivisionsData([]);
            } finally {
                setIsLoadingDivisions(false);
            }
        };

        fetchDivisions();
    }, [filters.departmentId]);

    // Reset divisionId when department changes
    useEffect(() => {
        if (filters.departmentId) {
            setFilters(prev => ({ ...prev, divisionId: '' }));
        }
    }, [filters.departmentId]);


    // Fetch financial years when planId changes
    useEffect(() => {
        const fetchFinancialYears = async () => {
            if (!filters.planId) {
                setFinancialYears([]);
                return;
            }

            setIsLoadingYears(true);
            try {
                const response = await axios.get(route('financial-years.by-plan', {
                    planId: filters.planId
                }));
                setFinancialYears(response.data.data);
            } catch (error) {
                console.error('Error fetching financial years:', error);
                setFinancialYears([]);
            } finally {
                setIsLoadingYears(false);
            }
        };

        fetchFinancialYears();
    }, [filters.planId]);

    // Reset fiscalYearId when plan changes
    useEffect(() => {
        if (filters.planId) {
            setFilters(prev => ({ ...prev, fiscalYearId: '' }));
        }
    }, [filters.planId]);

    // Filter divisions based on department
    const filteredDivisions = useMemo(() => {
        return filters.departmentId
            ? divisions.filter(div => div.department_id == filters.departmentId)
            : divisions;
    }, [filters.departmentId, divisions]);

    // Reset divisionId when department changes
    useEffect(() => {
        if (filters.departmentId) {
            setFilters(prev => ({ ...prev, divisionId: '' }));
        }
    }, [filters.departmentId]);

    // Apply filters handler
    const applyFilters = () => {
        setFiltersApplied(true);
        loadData(filters, activeTab);
    };

    // Reset all filters
    const resetFilters = () => {
        setFilters({
            planId: '',
            fiscalYearId: '',
            departmentId: '',
            divisionId: ''
        });
        setFinancialYears([]);
        setFiltersApplied(false);
    };

    // Handle tab changes
    const handleTabChange = (tab: string) => {
        setActiveTab(tab);
        if (filtersApplied) {
            loadData(filters, tab);
        }
    };

    // Load data with current filters
    const loadData = (currentFilters: FilterOptions, tab: string) => {
        setIsLoading(true);
        router.get(route(`performance.dashboard.${tab}.index`), currentFilters, {
            preserveState: true,
            replace: true,
            onFinish: () => setIsLoading(false),
        });
    };

    // Table configurations
    const tableConfig = {
        objectives: {
            columns: ['Objective', 'Description', 'Department', 'Division', 'Status'],
            rows: objectives.map(obj => ({
                id: obj.id,
                Objective: obj.objective_description,
                Description: obj.objective_remarks || '-',
                Department: obj.department?.department_name || '-',
                Division: obj.division?.division_name || '-',
                Status: obj.review_status || '-'
            })),
            createRoute: 'performance.dashboard.objectives.create',
            editRoute: 'performance.dashboard.objectives.edit',
            deleteType: 'objectives',
        },
        keyresults: {
            columns: ['Key Result', 'Description', 'Objective', 'Financial Year', 'Status'],
            rows: keyResults.map(kr => ({
                id: kr.id,
                'Key Result': kr.key_result,
                Description: kr.key_result_description || '-',
                Objective: kr.performance_objective?.objective_description || '-',
                'Financial Year': kr.financialYear?.fiscal_year || '-',
                Status: kr.review_status || '-'
            })),
            createRoute: 'performance.dashboard.keyresults.create',
            editRoute: 'performance.dashboard.keyresults.edit',
            deleteType: 'keyresults',
        },
        kpis: {
            columns: ['KPI', 'Description', 'Weightage', 'Target', 'Key Result', 'Status'],
            rows: kpis.map(kpi => ({
                id: kpi.id,
                KPI: kpi.key_performance_indicator,
                Description: kpi.kpi_description || '-',
                Weightage: kpi.kpi_weightage || '-',
                Target: kpi.target_value || '-',
                'Key Result': kpi.performanceKeyResult?.key_result || '-',
                Status: kpi.review_status || '-'
            })),
            createRoute: 'performance.dashboard.kpis.create',
            editRoute: 'performance.dashboard.kpis.edit',
            deleteType: 'kpis',
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this item?')) return;
        try {
            setIsLoading(true);
            await router.delete(route(`performance.${tableConfig[activeTab].deleteType}.destroy`, id));
        } catch (error) {
            console.error('Error deleting item:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AppLayout>
            <Head title="Performance Plan Dashboard" />
            <div className="p-4 space-y-4">
                {/* Filters Section */}
                <div className="p-4 bg-white rounded-lg shadow space-y-4">
                    <h2 className="text-lg font-semibold">Filter Data</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* Plan Filter */}
                        <div>
                            <Label>Five-Year Plan</Label>
                            <select
                                value={filters.planId}
                                onChange={(e) => setFilters({ ...filters, planId: e.target.value })}
                                disabled={isLoading}
                                className="w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="">Select Plan</option>
                                {fiveYearPlans.map((plan) => (
                                    <option key={plan.id} value={plan.id}>
                                        {plan.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Financial Year Filter */}
                        <div>
                            <Label>Financial Year</Label>
                            <select
                                value={filters.fiscalYearId}
                                onChange={(e) => setFilters({ ...filters, fiscalYearId: e.target.value })}
                                disabled={!filters.planId || isLoadingYears || isLoading}
                                className="w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="">Select Year</option>
                                {financialYears.map((year) => (
                                    <option key={year.fiscal_year_id} value={year.fiscal_year_id}>
                                        {year.fiscal_year}
                                    </option>
                                ))}
                            </select>
                            {isLoadingYears && (
                                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                </div>
                            )}
                        </div>

                        {/* Department Filter */}
                        <div>
                            <Label>Department</Label>
                            <select
                                value={filters.departmentId}
                                onChange={(e) => setFilters({ ...filters, departmentId: e.target.value })}
                                disabled={isLoading}
                                className="w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="">Select Department</option>
                                {departments.map((dept) => (
                                    <option key={dept.id} value={dept.id}>
                                        {dept.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Division Filter */}
                        <div>
                            <Label>Division</Label>
                            <select
                                value={filters.divisionId}
                                onChange={(e) => setFilters({ ...filters, divisionId: e.target.value })}
                                disabled={!filters.departmentId || isLoadingDivisions || isLoading}
                                className="w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="">Select Division</option>
                                {divisionsData.map((division) => (
                                    <option key={division.division_id} value={division.division_id}>
                                        {division.division_name}
                                    </option>
                                ))}
                            </select>
                            {isLoadingDivisions && (
                                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="flex justify-end space-x-2">
                        <Button
                            variant="outline"
                            onClick={resetFilters}
                            disabled={isLoading}
                        >
                            Reset
                        </Button>
                        <Button
                            onClick={applyFilters}
                            disabled={isLoading}
                        >
                            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Apply Filters'}
                        </Button>
                    </div>
                </div>

                {/* Only show data section when filters are applied */}
                {filtersApplied && (
                    <>
                        {/* Tabs */}
                        <div className="flex border-b">
                            {['objectives', 'keyresults', 'kpis'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => handleTabChange(tab)}
                                    disabled={isLoading}
                                    className={`px-6 py-3 font-medium ${activeTab === tab
                                        ? 'border-b-2 border-blue-600 text-blue-600'
                                        : 'text-gray-500 hover:text-gray-700'} ${isLoading ? 'opacity-50' : ''}`}
                                >
                                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                </button>
                            ))}
                        </div>

                        {/* Table */}
                        <div className="p-4 bg-white rounded-lg shadow">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-lg font-semibold">
                                    {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                                </h2>
                                <Link href={route(tableConfig[activeTab].createRoute)}>
                                    <Button variant="outline" className="flex items-center gap-2" disabled={isLoading}>
                                        <Plus className="w-4 h-4" /> Add New
                                    </Button>
                                </Link>
                            </div>
                            <Table
                                columns={tableConfig[activeTab].columns}
                                rows={tableConfig[activeTab].rows}
                                onEdit={(id) => router.visit(route(tableConfig[activeTab].editRoute, id))}
                                onDelete={handleDelete}
                                isLoading={isLoading}
                            />
                        </div>
                    </>
                )}
            </div>
        </AppLayout>
    );
}