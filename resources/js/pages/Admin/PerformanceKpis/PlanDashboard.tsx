import React, { useState, useMemo, useEffect } from 'react';
import { Head, Link, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Plus, Pencil, Trash, Loader2, Eye, X } from 'lucide-react';
import axios from 'axios';



interface TableProps {
    columns: string[];
    rows: Record<string, any>[];
    onEdit?: (id: number) => void;
    onDelete?: (id: number) => void;
    isLoading?: boolean;
    maxWords?: number; // Changed from maxLength to maxWords
}

const Table: React.FC<TableProps> = ({
    columns,
    rows,
    onEdit,
    onDelete,
    isLoading,
    maxWords = 20 // Default to 50 words
}) => {
    const [selectedCell, setSelectedCell] = useState<{ content: string, columnName: string } | null>(null);
    const [showModal, setShowModal] = useState(false);

    // Function to truncate by words instead of characters
    const truncateByWords = (text: string, wordLimit: number) => {
        if (typeof text !== 'string') return text;

        const words = text.trim().split(/\s+/);
        if (words.length <= wordLimit) return text;

        return words.slice(0, wordLimit).join(' ') + '...';
    };

    // Count words in text
    const countWords = (text: string) => {
        if (typeof text !== 'string') return 0;
        return text.trim().split(/\s+/).length;
    };

    const handleViewFullContent = (content: string, columnName: string) => {
        setSelectedCell({ content, columnName });
        setShowModal(true);
    };

    return (
        <>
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
                            rows.map((row, rowIndex) => (
                                <tr key={rowIndex} className="border-b hover:bg-gray-50">
                                    {columns.map((col, colIndex) => {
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

            {/* Modal Popup */}
            {showModal && selectedCell && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[80vh] overflow-hidden animate-slide-in">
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
                            <Button onClick={() => setShowModal(false)}>
                                Close
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slideIn {
                    from { transform: translateY(-20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                .animate-fade-in {
                    animation: fadeIn 0.3s ease-out;
                }
                .animate-slide-in {
                    animation: slideIn 0.3s ease-out;
                }
            `}</style>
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
        divisions = [],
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

    // Fetch objectives when filters change (for keyresults and kpis tabs)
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
            } catch (error) {
                console.error('Error fetching objectives:', error);
                setFilteredObjectives([]);
            } finally {
                setIsLoadingObjectives(false);
            }
        };

        if (activeTab === 'keyresults' || activeTab === 'kpis') {
            fetchObjectives();
        }
    }, [filters.planId, filters.departmentId, filters.divisionId, activeTab]);

    // Fetch key results when objective changes (for kpis tab)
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
                console.log('Key Results:', response.data);

                setFilteredKeyResults(response.data.data || []);
            } catch (error) {
                console.error('Error fetching key results:', error);
                setFilteredKeyResults([]);
            } finally {
                setIsLoadingKeyResults(false);
            }
        };

        if (activeTab === 'kpis') {
            fetchKeyResults();
        }
    }, [filters.objectiveId, activeTab]);

    // Reset dependent filters when parent filters change
    useEffect(() => {
        if (filters.departmentId) {
            setFilters(prev => ({ ...prev, divisionId: '' }));
        }
    }, [filters.departmentId]);

    useEffect(() => {
        if (filters.planId) {
            setFilters(prev => ({ ...prev, fiscalYearId: '' }));
        }
    }, [filters.planId]);

    useEffect(() => {
        if (filters.planId || filters.departmentId || filters.divisionId) {
            setFilters(prev => ({ ...prev, objectiveId: '' }));
        }
    }, [filters.planId, filters.departmentId, filters.divisionId]);

    useEffect(() => {
        if (filters.objectiveId) {
            setFilters(prev => ({ ...prev, keyResultId: '' }));
        }
    }, [filters.objectiveId]);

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
            divisionId: '',
            objectiveId: '',
            keyResultId: ''
        });
        setFinancialYears([]);
        setFilteredObjectives([]);
        setFilteredKeyResults([]);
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
    console.log(121223);
    console.log(objectives);
    
    
    const tableConfig = {
        objectives: {
            columns: ['Objective', 'Description', 'Department', 'Division', 'Status'],
            rows: objectives.map(obj => ({
                id: obj.performance_objective_id,
                Objective: obj.strategy_key_result.key_result,
                Description: obj.objective_description || '-',
                Department: obj.department?.department_name || '-',
                Division: obj.division?.division_name || '-',
                Status: obj.review_status || '-'
            })),
            createRoute: 'performance-objectives.create',
            editRoute: 'performance-objectives.edit',
            deleteType: 'objectives',
        },
        keyresults: {
            columns: ['Key Result', 'Description', 'Objective', 'Financial Year', 'Status'],
            rows: keyresults.map(kr => ({
                id: kr.performance_key_results_id,
                'Key Result': kr.key_result,
                Description: kr.key_result_description || '-',
                Objective: kr.performance_objective?.objective_description || '-',
                'Financial Year': kr.financialYear?.fiscal_year || '-',
                Status: kr.review_status || '-'
            })),
            createRoute: 'performance-keyresults.create',
            editRoute: 'performance-keyresults.edit',
            deleteType: 'keyresults',
        },
        kpis: {
            columns: ['KPI', 'Description', 'Weightage', 'Target', 'BaseLine', 'Target Value', 'Outstanding', 'Very Good', 'Good', 'Fair', 'Status'],
            rows: kpis.map(kpi => ({
                id: kpi.performance_kpis_id,
                KPI: kpi.key_performance_indicator,
                Description: kpi.kpi_description || '-',
                Weightage: kpi.kpi_weightage || '-',
                Target: kpi.target_value || '-',
                'BaseLine': kpi.base_line_value || '-',
                'Target Value': kpi.target_value || '-',
                'Outstanding': kpi.trend_value_outstanding || '-',
                'Very Good': kpi.trend_value_very_good || '-',
                'Good': kpi.trend_value_good || '-',
                'Fair': kpi.trend_value_fair || '-',
                Status: kpi.review_status || '-'
            })),
            createRoute: 'performance-kpis.create',
            editRoute: 'performance-kpis.edit',
            deleteType: 'kpis',
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this item?')) return;
        try {
            setIsLoading(true);
            await router.delete(route(`performance-${tableConfig[activeTab].deleteType}.destroy`, id));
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

                        {/* Objective Filter (for keyresults and kpis tabs) */}
                        {(activeTab === 'keyresults' || activeTab === 'kpis') && (
                            <div>
                                <Label>Objective</Label>
                                <select
                                    value={filters.objectiveId}
                                    onChange={(e) => setFilters({ ...filters, objectiveId: e.target.value })}
                                    disabled={isLoadingObjectives || isLoading}
                                    className="w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="">Select Objective</option>
                                    {filteredObjectives.map((objective) => (
                                        <option key={objective.performance_objective_id} value={objective.performance_objective_id}>
                                            {objective.objective_description}
                                        </option>
                                    ))}
                                </select>
                                {isLoadingObjectives && (
                                    <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Key Result Filter (for kpis tab) */}
                        {activeTab === 'kpis' && (
                            <div>
                                <Label>Key Result</Label>
                                <select
                                    value={filters.keyResultId}
                                    onChange={(e) => setFilters({ ...filters, keyResultId: e.target.value })}
                                    disabled={!filters.objectiveId || isLoadingKeyResults || isLoading}
                                    className="w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="">Select Key Result</option>
                                    {filteredKeyResults.map((keyResult) => (
                                        <option key={keyResult.performance_key_results_id} value={keyResult.performance_key_results_id}>
                                            {keyResult.key_result}
                                        </option>
                                    ))}
                                </select>
                                {isLoadingKeyResults && (
                                    <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                    </div>
                                )}
                            </div>
                        )}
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

                            {/* Display selected objective and key result when filtered */}
                            {(filters.objectiveId || filters.keyResultId) && (
                                <div className="mb-4 p-3 bg-blue-50 rounded-md border border-blue-200 space-y-2">
                                    {filters.objectiveId && (
                                        <div>
                                            <span className="font-medium">Selected Objective: </span>
                                            {filteredObjectives.find((obj: any) => obj.performance_objective_id == filters.objectiveId)?.objective_description || "N/A"}
                                        </div>
                                    )}
                                    {filters.keyResultId && (
                                        <div>
                                            <span className="font-medium">Selected Key Result: </span>
                                            {filteredKeyResults.find((kr: any) => kr.performance_key_results_id == filters.keyResultId)?.key_result || "N/A"}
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
                            />
                        </div>
                    </>
                )}
            </div>
        </AppLayout>
    );
}