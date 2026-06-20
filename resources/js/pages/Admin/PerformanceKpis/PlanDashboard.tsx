import React, { useState, useEffect } from 'react';
import { Head, Link, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Plus, Pencil, Trash, Loader2, Eye, X, MoreVertical } from 'lucide-react';
import axios from 'axios';

interface MenuItemDef {
    label: string;
    onClick: () => void;
}

interface TableProps {
    columns: string[];
    rows: Record<string, any>[];
    onEdit?: (id: number) => void;
    onDelete?: (id: number) => void;
    isLoading?: boolean;
    maxWords?: number;
    rowMenuItems?: (row: Record<string, any>) => MenuItemDef[];
}

const Table: React.FC<TableProps> = ({
    columns,
    rows,
    onEdit,
    onDelete,
    isLoading,
    maxWords = 20,
    rowMenuItems,
}) => {
    const [selectedCell, setSelectedCell] = useState<{ content: string; columnName: string } | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [openMenuRowIndex, setOpenMenuRowIndex] = useState<number | null>(null);

    const truncateByWords = (text: string, wordLimit: number) => {
        if (typeof text !== 'string') return text;
        const words = text.trim().split(/\s+/);
        if (words.length <= wordLimit) return text;
        return words.slice(0, wordLimit).join(' ') + '...';
    };

    const countWords = (text: string) => {
        if (typeof text !== 'string') return 0;
        return text.trim().split(/\s+/).length;
    };

    const handleViewFullContent = (content: string, columnName: string) => {
        setSelectedCell({ content, columnName });
        setShowModal(true);
    };

    const hasActions = onEdit || onDelete || rowMenuItems;

    return (
        <>
            {/* Backdrop to close dropdown */}
            {openMenuRowIndex !== null && (
                <div
                    className="fixed inset-0 z-10"
                    onClick={() => setOpenMenuRowIndex(null)}
                />
            )}

            <div className="overflow-x-auto border rounded-lg">
                <table className="min-w-full text-sm text-left">
                    <thead className="bg-gray-100">
                        <tr>
                            {columns.map((col) => (
                                <th key={col} className="px-4 py-2 font-semibold border-b">{col}</th>
                            ))}
                            {hasActions && <th className="px-4 py-2 font-semibold border-b">Actions</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan={columns.length + (hasActions ? 1 : 0)} className="px-4 py-6 text-center">
                                    <div className="flex justify-center">
                                        <Loader2 className="w-6 h-6 animate-spin" />
                                    </div>
                                </td>
                            </tr>
                        ) : rows.length > 0 ? (
                            rows.map((row, rowIndex) => (
                                <tr key={rowIndex} className="border-b hover:bg-gray-50">
                                    {columns.map((col) => {
                                        const cellValue = row[col] ?? '-';
                                        const wordCount = typeof cellValue === 'string' ? countWords(cellValue) : 0;
                                        const shouldTruncate = wordCount > maxWords;

                                        return (
                                            <td key={col} className="px-4 py-2 whitespace-pre-wrap break-words relative group">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1" style={{ maxWidth: '300px' }}>
                                                        {shouldTruncate ? truncateByWords(cellValue, maxWords) : cellValue}
                                                    </div>
                                                    {shouldTruncate && (
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => handleViewFullContent(cellValue, col)}
                                                            className="opacity-70 group-hover:opacity-100 transition-opacity ml-2 flex-shrink-0"
                                                            title="View full content"
                                                        >
                                                            <Eye className="w-3 h-3" />
                                                        </Button>
                                                    )}
                                                </div>
                                            </td>
                                        );
                                    })}
                                    {hasActions && (
                                        <td className="px-4 py-2">
                                            <div className="flex gap-2 items-center">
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
                                                {rowMenuItems && (
                                                    <div className="relative z-20">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                setOpenMenuRowIndex(openMenuRowIndex === rowIndex ? null : rowIndex);
                                                            }}
                                                            title="More options"
                                                        >
                                                            <MoreVertical className="w-4 h-4" />
                                                        </Button>
                                                        {openMenuRowIndex === rowIndex && (
                                                            <div className="absolute right-0 bottom-full z-30 bg-white border rounded-md shadow-lg min-w-[160px]">
                                                                {rowMenuItems(row).map((item, i) => (
                                                                    <button
                                                                        key={i}
                                                                        className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-colors"
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            item.onClick();
                                                                            setOpenMenuRowIndex(null);
                                                                        }}
                                                                    >
                                                                        {item.label}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length + (hasActions ? 1 : 0)} className="px-4 py-6 text-center text-gray-500">
                                    No records found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Full content modal */}
            {showModal && selectedCell && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[80vh] overflow-hidden">
                        <div className="flex justify-between items-center p-4 border-b">
                            <h3 className="text-lg font-semibold">Full Content: {selectedCell.columnName}</h3>
                            <button
                                onClick={() => setShowModal(false)}
                                className="text-gray-500 hover:text-gray-700 transition-colors"
                                aria-label="Close"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-4 overflow-y-auto max-h-[60vh]">
                            <div className="whitespace-pre-wrap break-words text-sm bg-gray-50 p-4 rounded">
                                {selectedCell.content}
                            </div>
                            <div className="mt-2 text-xs text-gray-500">
                                Word count: {countWords(selectedCell.content)}
                            </div>
                        </div>
                        <div className="p-4 border-t flex justify-end">
                            <Button onClick={() => setShowModal(false)}>Close</Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};


interface FilterOptions {
    planId?: string;
    fiscalYearId?: string;
    departmentId?: string;
    divisionId?: string;
    objectiveId?: string;
    keyResultId?: string;
}

export default function PlanDashboard() {
    const { props } = usePage();
    const {
        tab: initialTab = 'objectives',
        objectives = [],
        keyresults = [],
        kpis = [],
        filters: initialFilters = {},
        fiveYearPlans = [],
        departments = [],
        hasFilters = false
    } = props;

    const [activeTab, setActiveTab] = useState(initialTab);
    const [filters, setFilters] = useState({
        planId: initialFilters.planId || '',
        fiscalYearId: initialFilters.fiscalYearId || '',
        departmentId: initialFilters.departmentId || '',
        divisionId: initialFilters.divisionId || '',
        objectiveId: initialFilters.objectiveId || '',
        keyResultId: initialFilters.keyResultId || ''
    });

    const [isLoading, setIsLoading] = useState(false);
    const [filtersApplied, setFiltersApplied] = useState(hasFilters);
    const [financialYears, setFinancialYears] = useState([]);
    const [isLoadingYears, setIsLoadingYears] = useState(false);
    const [divisionsData, setDivisionsData] = useState([]);
    const [isLoadingDivisions, setIsLoadingDivisions] = useState(false);
    const [filteredObjectives, setFilteredObjectives] = useState([]);
    const [isLoadingObjectives, setIsLoadingObjectives] = useState(false);
    const [filteredKeyResults, setFilteredKeyResults] = useState([]);
    const [isLoadingKeyResults, setIsLoadingKeyResults] = useState(false);

    // Fetch divisions when department changes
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
                    setDivisionsData([]);
                }
            } catch {
                setDivisionsData([]);
            } finally {
                setIsLoadingDivisions(false);
            }
        };
        fetchDivisions();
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
            } catch {
                setFinancialYears([]);
            } finally {
                setIsLoadingYears(false);
            }
        };
        fetchFinancialYears();
    }, [filters.planId]);

    // Fetch objectives for keyresults/kpis filter dropdowns
    useEffect(() => {
        const fetchObjectives = async () => {
            if (!filters.planId && !filters.departmentId && !filters.divisionId) {
                setFilteredObjectives([]);
                return;
            }
            setIsLoadingObjectives(true);
            try {
                const params = {
                    planId: filters.planId,
                    departmentId: filters.departmentId,
                    divisionId: filters.divisionId
                };
                const response = await axios.get(route('objectives.data.filtered'), { params });
                setFilteredObjectives(response.data.data || []);
            } catch {
                setFilteredObjectives([]);
            } finally {
                setIsLoadingObjectives(false);
            }
        };

        if (activeTab === 'keyresults' || activeTab === 'kpis') {
            fetchObjectives();
        }
    }, [filters.planId, filters.departmentId, filters.divisionId, activeTab]);

    // Fetch key results when objectiveId changes (for kpis tab filter)
    useEffect(() => {
        const fetchKeyResults = async () => {
            if (!filters.objectiveId) {
                setFilteredKeyResults([]);
                return;
            }
            setIsLoadingKeyResults(true);
            try {
                const response = await axios.get(route('key-results.data.by-objective', {
                    objectiveId: filters.objectiveId
                }));
                setFilteredKeyResults(response.data.data || []);
            } catch {
                setFilteredKeyResults([]);
            } finally {
                setIsLoadingKeyResults(false);
            }
        };

        if (activeTab === 'kpis') {
            fetchKeyResults();
        }
    }, [filters.objectiveId, activeTab]);

    // Load data via Inertia
    const loadData = (currentFilters: FilterOptions, tab: string) => {
        setIsLoading(true);
        router.get(route(`performance.dashboard.${tab}.index`), currentFilters, {
            preserveState: true,
            replace: true,
            onFinish: () => setIsLoading(false),
        });
    };

    // Handle individual filter changes (auto-applies)
    const handleFilterChange = (name: string, value: string) => {
        const newFilters = { ...filters, [name]: value };

        if (name === 'planId') {
            newFilters.fiscalYearId = '';
            newFilters.objectiveId = '';
            newFilters.keyResultId = '';
        } else if (name === 'departmentId') {
            newFilters.divisionId = '';
            newFilters.objectiveId = '';
            newFilters.keyResultId = '';
        } else if (name === 'divisionId') {
            newFilters.objectiveId = '';
            newFilters.keyResultId = '';
        } else if (name === 'objectiveId') {
            newFilters.keyResultId = '';
        }

        setFilters(newFilters);
        setFiltersApplied(true);
        loadData(newFilters, activeTab);
    };

    // Navigate to Key Results tab filtered by a specific objective
    const handleViewKeyResults = (objectiveId: string | number) => {
        const newFilters = { ...filters, objectiveId: String(objectiveId), keyResultId: '' };
        setFilters(newFilters);
        setActiveTab('keyresults');
        setFiltersApplied(true);
        loadData(newFilters, 'keyresults');
    };

    // Navigate to KPIs tab filtered by a specific key result (and its parent objective)
    const handleViewKpis = (objectiveId: string | number, keyResultId: string | number) => {
        const newFilters = { ...filters, objectiveId: String(objectiveId), keyResultId: String(keyResultId) };
        setFilters(newFilters);
        setActiveTab('kpis');
        setFiltersApplied(true);
        loadData(newFilters, 'kpis');
    };

    // Reset all filters
    const resetFilters = () => {
        const clearedFilters = {
            planId: '',
            fiscalYearId: '',
            departmentId: '',
            divisionId: '',
            objectiveId: '',
            keyResultId: ''
        };
        setFilters(clearedFilters);
        setFinancialYears([]);
        setFilteredObjectives([]);
        setFilteredKeyResults([]);
        setFiltersApplied(true);
        loadData(clearedFilters, activeTab);
    };

    // Handle tab changes
    const handleTabChange = (tab: string) => {
        setActiveTab(tab);
        if (filtersApplied) {
            loadData(filters, tab);
        }
    };

    // Table configurations
    const objectivesRows = objectives.map((obj: any) => ({
        id: obj.performance_objective_id,
        Objective: obj.strategy_key_result?.key_result || '-',
        Department: obj.responsible_department_names || '-',
        Division: obj.division?.division_name || '-',
        Status: obj.review_status || '-',
    }));

    const keyresultsRows = keyresults.map((kr: any) => ({
        id: kr.performance_key_results_id,
        _objectiveId: kr.performance_objective?.performance_objective_id,
        'Key Result': kr.key_result,
        Description: kr.key_result_description || '-',
        Objective: kr.performance_objective?.strategy_key_result?.key_result || '-',
        'Financial Year': kr.financial_year?.fiscal_year || '-',
        Status: kr.review_status || '-',
    }));

    const kpisRows = kpis.map((kpi: any) => ({
        id: kpi.performance_kpis_id,
        KPI: kpi.key_performance_indicator,
        Description: kpi.kpi_description || '-',
        Weightage: kpi.kpi_weightage || '-',
        BaseLine: kpi.base_line_value || '-',
        'Target Value': kpi.target_value || '-',
        Outstanding: kpi.trend_value_outstanding || '-',
        'Very Good': kpi.trend_value_very_good || '-',
        Good: kpi.trend_value_good || '-',
        Fair: kpi.trend_value_fair || '-',
        Status: kpi.review_status || '-',
    }));

    const tableConfig: Record<string, {
        columns: string[];
        rows: Record<string, any>[];
        createRoute: string;
        editRoute: string;
        deleteType: string;
        rowMenuItems?: (row: Record<string, any>) => MenuItemDef[];
    }> = {
        objectives: {
            columns: ['Objective', 'Department', 'Division', 'Status'],
            rows: objectivesRows,
            createRoute: 'performance-objectives.create',
            editRoute: 'performance-objectives.edit',
            deleteType: 'objectives',
            rowMenuItems: (row) => [
                {
                    label: 'View Key Results',
                    onClick: () => handleViewKeyResults(row.id),
                },
            ],
        },
        keyresults: {
            columns: ['Key Result', 'Description', 'Objective', 'Financial Year', 'Status'],
            rows: keyresultsRows,
            createRoute: 'performance-keyresults.create',
            editRoute: 'performance-keyresults.edit',
            deleteType: 'keyresults',
            rowMenuItems: (row) => [
                {
                    label: 'View KPIs',
                    onClick: () => handleViewKpis(row._objectiveId, row.id),
                },
            ],
        },
        kpis: {
            columns: ['KPI', 'Description', 'Weightage', 'BaseLine', 'Target Value', 'Outstanding', 'Very Good', 'Good', 'Fair', 'Status'],
            rows: kpisRows,
            createRoute: 'performance-kpis.create',
            editRoute: 'performance-kpis.edit',
            deleteType: 'kpis',
        },
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this item?')) return;
        try {
            setIsLoading(true);
            await router.delete(route(`performance-${tableConfig[activeTab].deleteType}.destroy`, id));
        } catch {
            // error handled by Inertia
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AppLayout>
            <Head title="Create Annual Performance Dashboard" />
            <div className="p-4 space-y-4">
                {/* Filters */}
                <div className="p-4 bg-white rounded-lg shadow space-y-4">
                    <h2 className="text-lg font-semibold">Create Annual Performance Dashboard</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* Five-Year Plan */}
                        <div>
                            <Label>Five-Year Plan</Label>
                            <select
                                value={filters.planId}
                                onChange={(e) => handleFilterChange('planId', e.target.value)}
                                disabled={isLoading}
                                className="w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="">Select Plan</option>
                                {fiveYearPlans.map((plan: any) => (
                                    <option key={plan.id} value={plan.id}>{plan.name}</option>
                                ))}
                            </select>
                        </div>

                        {/* Financial Year */}
                        {activeTab !== 'objectives' && (
                            <div>
                                <Label>Financial Year</Label>
                                <select
                                    value={filters.fiscalYearId}
                                    onChange={(e) => handleFilterChange('fiscalYearId', e.target.value)}
                                    disabled={!filters.planId || isLoadingYears || isLoading}
                                    className="w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">Select Year</option>
                                    {financialYears.map((year: any) => (
                                        <option key={year.fiscal_year_id} value={year.fiscal_year_id}>
                                            {year.fiscal_year}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {/* Department */}
                        <div>
                            <Label>Department</Label>
                            <select
                                value={filters.departmentId}
                                onChange={(e) => handleFilterChange('departmentId', e.target.value)}
                                disabled={isLoading}
                                className="w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="">Select Department</option>
                                {departments.map((dept: any) => (
                                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                                ))}
                            </select>
                        </div>

                        {/* Division */}
                        <div>
                            <Label>Division</Label>
                            <select
                                value={filters.divisionId}
                                onChange={(e) => handleFilterChange('divisionId', e.target.value)}
                                disabled={!filters.departmentId || isLoadingDivisions || isLoading}
                                className="w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="">Select Division</option>
                                {divisionsData.map((division: any) => (
                                    <option key={division.division_id} value={division.division_id}>
                                        {division.division_name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Objective filter (keyresults / kpis tabs) */}
                        {(activeTab === 'keyresults' || activeTab === 'kpis') && (
                            <div>
                                <Label>Objective</Label>
                                <select
                                    value={filters.objectiveId}
                                    onChange={(e) => handleFilterChange('objectiveId', e.target.value)}
                                    disabled={isLoadingObjectives || isLoading}
                                    className="w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">Select Objective</option>
                                    {filteredObjectives.map((objective: any) => (
                                        <option key={objective.performance_objective_id} value={objective.performance_objective_id}>
                                            {objective.objective_description || 'Objective #' + objective.performance_objective_id}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {/* Key Result filter (kpis tab) */}
                        {activeTab === 'kpis' && (
                            <div>
                                <Label>Key Result</Label>
                                <select
                                    value={filters.keyResultId}
                                    onChange={(e) => handleFilterChange('keyResultId', e.target.value)}
                                    disabled={!filters.objectiveId || isLoadingKeyResults || isLoading}
                                    className="w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">Select Key Result</option>
                                    {filteredKeyResults.map((kr: any) => (
                                        <option key={kr.performance_key_results_id} value={kr.performance_key_results_id}>
                                            {kr.key_result}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end">
                        <Button variant="outline" onClick={resetFilters} disabled={isLoading}>
                            Reset
                        </Button>
                    </div>
                </div>

                {filtersApplied && (
                    <>
                        {/* Tabs */}
                        <div className="flex border-b">
                            {['objectives', 'keyresults', 'kpis'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => handleTabChange(tab)}
                                    disabled={isLoading}
                                    className={`px-6 py-3 font-medium ${
                                        activeTab === tab
                                            ? 'border-b-2 border-blue-600 text-blue-600'
                                            : 'text-gray-500 hover:text-gray-700'
                                    } ${isLoading ? 'opacity-50' : ''}`}
                                >
                                    {tab === 'kpis' ? 'KPIs' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                                </button>
                            ))}
                        </div>

                        {/* Table section */}
                        <div className="p-4 bg-white rounded-lg shadow">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-lg font-semibold">
                                    {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                                </h2>
                                {activeTab !== 'objectives' && (
                                    <Link href={route(tableConfig[activeTab].createRoute, {
                                        plan_id: filters.planId,
                                        fiscal_year_id: filters.fiscalYearId,
                                        objective_id: activeTab === 'keyresults' ? filters.objectiveId : undefined,
                                        performance_objective_id: (activeTab === 'keyresults' || activeTab === 'kpis') ? filters.objectiveId : undefined,
                                        performance_key_result_id: activeTab === 'kpis' ? filters.keyResultId : undefined,
                                    })}>
                                        <Button variant="outline" className="flex items-center gap-2" disabled={isLoading}>
                                            <Plus className="w-4 h-4" /> Add New
                                        </Button>
                                    </Link>
                                )}
                            </div>

                            {/* Active filter info */}
                            {(filters.objectiveId || filters.keyResultId) && (
                                <div className="mb-4 p-3 bg-blue-50 rounded-md border border-blue-200 space-y-1 text-sm">
                                    {filters.objectiveId && (
                                        <div>
                                            <span className="font-medium">Selected Objective: </span>
                                            {filteredObjectives.find((obj: any) =>
                                                obj.performance_objective_id == filters.objectiveId
                                            )?.objective_description || 'Objective #' + filters.objectiveId}
                                        </div>
                                    )}
                                    {filters.keyResultId && (
                                        <div>
                                            <span className="font-medium">Selected Key Result: </span>
                                            {filteredKeyResults.find((kr: any) =>
                                                kr.performance_key_results_id == filters.keyResultId
                                            )?.key_result || 'N/A'}
                                        </div>
                                    )}
                                </div>
                            )}

                            <Table
                                columns={tableConfig[activeTab].columns}
                                rows={tableConfig[activeTab].rows}
                                onEdit={(id) => router.visit(route(tableConfig[activeTab].editRoute, id))}
                                onDelete={handleDelete}
                                isLoading={isLoading}
                                rowMenuItems={tableConfig[activeTab].rowMenuItems}
                            />
                        </div>
                    </>
                )}
            </div>
        </AppLayout>
    );
}
