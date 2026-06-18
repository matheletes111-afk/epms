import React, { useState, useEffect } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
    Select, 
    SelectContent, 
    SelectItem, 
    SelectTrigger, 
    SelectValue 
} from '@/components/ui/select';
import axios from 'axios';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { 
    FileSpreadsheet, 
    FileText, 
    LayoutDashboard, 
    Filter, 
    Loader2,
    ChevronRight,
    Search,
    BarChart3
} from 'lucide-react';

export default function PlanDashboard({
    fiveYearPlans = [],
    departments = [],
    initialFinancialYears = [],
    selectedDepartment = null
}: {
    fiveYearPlans: Array<{ five_year_plan_id: string; five_year_plan_name: string }>;
    departments: Array<{ department_id: string; department_name: string }>;
    initialFinancialYears: Array<{ fiscal_year_id: string; fiscal_year: string; five_year_plan_id: string }>;
    selectedDepartment?: string | null;
}) {
    const [selectedPlanId, setSelectedPlanId] = useState('');
    const [filteredFinancialYears, setFilteredFinancialYears] = useState([]);
    const [selectedFinancialYearId, setSelectedFinancialYearId] = useState('');
    const [selectedDepartmentId, setSelectedDepartmentId] = useState(selectedDepartment || '');
    const [divisions, setFilteredDivisions] = useState([]);
    const [selectedDivisionId, setSelectedDivisionId] = useState('');
    const [objectivesData, setObjectivesData] = useState([]);
    const [performanceReviewType, setPerformanceReviewType] = useState('');
    const [isLoading, setIsLoading] = useState({
        financialYears: false,
        divisions: false,
        objectives: false,
    });

    const handlePlanChange = async (value: string) => {
        const planId = value;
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

    const handleFinancialYearChange = async (value: string) => {
        const financialYearId = value;
        setSelectedFinancialYearId(financialYearId);
        setObjectivesData([]); // Clear objectives data when financial year changes

        if (selectedPlanId && financialYearId) {
            await fetchObjectives(selectedPlanId, financialYearId, performanceReviewType);
        }
    };

    const fetchObjectives = async (planId: string, financialYearId: string, reviewType?: string) => {
        setIsLoading((prev) => ({ ...prev, objectives: true }));
        try {
            const params = {
                planId,
                financial_year: financialYearId,
                department_id: selectedDepartmentId || undefined,
                division_id: selectedDivisionId || undefined,
                review_type: reviewType || undefined,
            };

            const response = await axios.get(route('performance.objectives.by-plan-year', params));
            setObjectivesData(response.data.data || []);
        } catch (error) {
            console.error('Error fetching objectives:', error);
            setObjectivesData([]);
        } finally {
            setIsLoading((prev) => ({ ...prev, objectives: false }));
        }
    };

    const handleDepartmentChange = async (value: string) => {
        const departmentId = value;
        setSelectedDepartmentId(departmentId);
        setSelectedDivisionId(''); // Reset division selection

        if (departmentId) {
            await fetchDivisions(departmentId);
        } else {
            setFilteredDivisions([]);
        }

        // Trigger objectives refresh if we have required filters
        if (selectedPlanId && selectedFinancialYearId) {
            await fetchObjectives(selectedPlanId, selectedFinancialYearId, performanceReviewType);
        }
    };

    const handleDivisionChange = async (value: string) => {
        const divisionId = value;
        setSelectedDivisionId(divisionId);

        if (selectedPlanId && selectedFinancialYearId) {
            fetchObjectives(selectedPlanId, selectedFinancialYearId, performanceReviewType);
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

    const handlePerformanceReviewTypeChange = async (value: string) => {
        setPerformanceReviewType(value);
        if (selectedPlanId && selectedFinancialYearId) {
            await fetchObjectives(selectedPlanId, selectedFinancialYearId, value);
        }
    };

    const handleDownload = (format: 'excel' | 'pdf') => {
        const params = new URLSearchParams();
        if (selectedPlanId) params.append('fiveyearplan', selectedPlanId);
        if (selectedFinancialYearId) params.append('fiscal_year', selectedFinancialYearId);
        if (selectedDepartmentId) params.append('department_id', selectedDepartmentId);
        if (selectedDivisionId) params.append('division_id', selectedDivisionId);
        if (performanceReviewType) params.append('review_type', performanceReviewType);

        const url = `/admin/reports/performance-plan/${format}?${params.toString()}`;
        window.open(url, '_blank');
    };

    const filteredObjectives = objectivesData.filter(obj => {
        if (!selectedDepartmentId && !selectedDivisionId) return true;
        const departmentMatch = !selectedDepartmentId || obj.department_id?.toString() === selectedDepartmentId.toString();
        const divisionMatch = !selectedDivisionId || obj.division_id?.toString() === selectedDivisionId.toString();
        return departmentMatch && divisionMatch;
    });

    const renderKPICell = (objective, renderContent) => {
        return objective.performance_key_results?.map((keyResult) => (
            <div key={keyResult.performance_key_results_id} className="space-y-2">
                {keyResult.performance_kpis?.map((kpi) => (
                    <div key={kpi.performance_kpis_id} className="p-1 border-b border-gray-100 last:border-0">
                        {renderContent(kpi)}
                    </div>
                ))}
            </div>
        ));
    };

    const renderKPIStatus = (objective, renderContent) => {
        const achievedStatuses = [];
        objective.performance_key_results?.forEach((keyResult) => {
            keyResult.performance_kpis?.forEach((kpi) => {
                const status = renderContent(kpi);
                if (status !== undefined) {
                    achievedStatuses.push(status);
                }
            });
        });
        return achievedStatuses;
    };

    const preparePieChartData = () => {
        if (!objectivesData.length) return [];

        const statusMap = { 3: 'At Risk', 4: 'On Track', 5: 'Achieved' };
        const statusCounts = { 'Achieved': 0, 'On Track': 0, 'At Risk': 0, 'Not Started': 0 };
        let totalKPIs = 0;

        objectivesData.forEach(objective => {
            objective.performance_key_results?.forEach(keyResult => {
                keyResult.performance_kpis?.forEach(kpi => {
                    totalKPIs++;
                    const statusValue = kpi?.updates?.[0]?.achieved_value;
                    if (statusValue in statusMap) {
                        statusCounts[statusMap[statusValue]]++;
                    } else {
                        statusCounts['Not Started']++;
                    }
                });
            });
        });

        return Object.entries(statusCounts)
            .filter(([_, count]) => count > 0)
            .map(([name, value]) => ({
                name,
                value,
                percent: totalKPIs > 0 ? ((value / totalKPIs) * 100).toFixed(1) + '%' : '0%'
            }));
    };

    const pieChartData = preparePieChartData();
    const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#94a3b8'];

    const statusClasses = {
        1: 'bg-green-50 border-l-4 border-green-500',
        2: 'bg-yellow-50 border-l-4 border-yellow-500',
        3: 'bg-red-50 border-l-4 border-red-500',
    };

    const truncateText = (text, maxWords) => {
        if (!text) return '';
        const words = text.split(' ');
        if (words.length <= maxWords) return text;
        
        const chunks = [];
        for (let i = 0; i < words.length; i += maxWords) {
            chunks.push(words.slice(i, i + maxWords).join(' '));
        }

        return chunks.map((chunk, index) => (
            <React.Fragment key={index}>
                {chunk}
                {index < chunks.length - 1 && <br />}
            </React.Fragment>
        ));
    };

    return (
        <AppLayout>
            <Head title="Annual Performance Report" />
            <div className="flex flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Annual Performance Report</h1>
                        <p className="text-sm text-gray-500 mt-1">Monitor and analyze performance metrics across the organization.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button 
                            variant="outline" 
                            size="sm"
                            className="bg-green-50 text-green-700 border-green-200 hover:bg-green-100 hover:text-green-800 transition-colors"
                            onClick={() => handleDownload('excel')}
                        >
                            <FileSpreadsheet className="w-4 h-4 mr-2" />
                            Download Excel
                        </Button>
                        <Button 
                            variant="outline" 
                            size="sm"
                            className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 hover:text-blue-800 transition-colors"
                            onClick={() => handleDownload('pdf')}
                        >
                            <FileText className="w-4 h-4 mr-2" />
                            Download PDF
                        </Button>
                    </div>
                </div>

                {/* Filters Section */}
                <Card className="shadow-sm border-gray-200">
                    <CardContent className="p-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {/* Five-Year Plan */}
                            <div className="space-y-2">
                                <Label className="text-xs font-semibold uppercase tracking-wider text-gray-500">Five-Year Plan</Label>
                                <Select value={selectedPlanId} onValueChange={handlePlanChange}>
                                    <SelectTrigger className="w-full bg-gray-50/50 border-gray-200 focus:ring-2 focus:ring-primary/20">
                                        <SelectValue placeholder="Select a plan" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {fiveYearPlans.map((plan) => (
                                            <SelectItem key={plan.five_year_plan_id} value={plan.five_year_plan_id}>
                                                {plan.five_year_plan_name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Financial Year */}
                            <div className="space-y-2">
                                <Label className="text-xs font-semibold uppercase tracking-wider text-gray-500">Financial Year</Label>
                                <Select 
                                    value={selectedFinancialYearId} 
                                    onValueChange={handleFinancialYearChange}
                                    disabled={isLoading.financialYears || !selectedPlanId}
                                >
                                    <SelectTrigger className="w-full bg-gray-50/50 border-gray-200 focus:ring-2 focus:ring-primary/20">
                                        <SelectValue placeholder={isLoading.financialYears ? "Loading..." : "Select a year"} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {filteredFinancialYears.map((year) => (
                                            <SelectItem key={year.fiscal_year_id} value={year.fiscal_year_id}>
                                                {year.fiscal_year}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Performance Review Type */}
                            <div className="space-y-2">
                                <Label className="text-xs font-semibold uppercase tracking-wider text-gray-500">Review Type</Label>
                                <Select value={performanceReviewType} onValueChange={handlePerformanceReviewTypeChange}>
                                    <SelectTrigger className="w-full bg-gray-50/50 border-gray-200 focus:ring-2 focus:ring-primary/20">
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="1">Quarterly</SelectItem>
                                        <SelectItem value="2">Half Yearly</SelectItem>
                                        <SelectItem value="3">Yearly</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Department */}
                            <div className="space-y-2">
                                <Label className="text-xs font-semibold uppercase tracking-wider text-gray-500">Department</Label>
                                <Select value={selectedDepartmentId} onValueChange={handleDepartmentChange}>
                                    <SelectTrigger className="w-full bg-gray-50/50 border-gray-200 focus:ring-2 focus:ring-primary/20">
                                        <SelectValue placeholder="Select department" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {departments.map((dept) => (
                                            <SelectItem key={dept.department_id} value={dept.department_id}>
                                                {dept.department_name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Division (Conditional) */}
                        {selectedDepartmentId && (
                            <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                <div className="space-y-2">
                                    <Label className="text-xs font-semibold uppercase tracking-wider text-gray-500">Division</Label>
                                    <Select 
                                        value={selectedDivisionId} 
                                        onValueChange={handleDivisionChange}
                                        disabled={isLoading.divisions || isLoading.objectives}
                                    >
                                        <SelectTrigger className="w-full bg-gray-50/50 border-gray-200 focus:ring-2 focus:ring-primary/20">
                                            <SelectValue placeholder={isLoading.divisions ? "Loading..." : "Select division"} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {divisions.map((div) => (
                                                <SelectItem key={div.division_id} value={div.division_id}>
                                                    {div.division_name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Performance Overview Chart */}
                    <Card className="lg:col-span-1 shadow-sm border-gray-200 overflow-hidden flex flex-col">
                        <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-4 px-6">
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <BarChart3 className="w-4 h-4 text-primary" />
                                Performance Overview
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1 flex items-center justify-center p-6 min-h-[300px]">
                            {objectivesData.length > 0 ? (
                                <div className="w-full h-full flex flex-col items-center">
                                    <ResponsiveContainer width="100%" height={250}>
                                        <PieChart>
                                            <Pie
                                                data={pieChartData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={80}
                                                paddingAngle={5}
                                                dataKey="value"
                                                label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                                            >
                                                {pieChartData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                ))}
                                            </Pie>
                                            <Tooltip 
                                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                            />
                                            <Legend verticalAlign="bottom" height={36}/>
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center text-center p-8 w-full h-full">
                                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 border border-gray-100">
                                        <Filter className="w-8 h-8 text-gray-300" />
                                    </div>
                                    <h3 className="text-sm font-medium text-gray-900">No Data to Display</h3>
                                    <p className="text-xs text-gray-500 mt-2 max-w-[200px]">
                                        Select a plan and financial year to see the performance breakdown.
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Quick Stats or Additional Info could go here in future */}
                </div>

                {/* Objectives Table */}
                <Card className="shadow-sm border-gray-200">
                    <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-4 px-6 flex flex-row items-center justify-between">
                        <CardTitle className="text-sm font-semibold flex items-center gap-2">
                            <LayoutDashboard className="w-4 h-4 text-primary" />
                            Performance Objectives
                        </CardTitle>
                        {isLoading.objectives && <Loader2 className="w-4 h-4 animate-spin text-primary" />}
                    </CardHeader>
                    <CardContent className="p-0">
                        {isLoading.objectives ? (
                            <div className="flex flex-col items-center justify-center py-24">
                                <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                                <p className="text-sm text-gray-500">Fetching objectives...</p>
                            </div>
                        ) : filteredObjectives.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-[10px] font-bold text-gray-500 uppercase tracking-widest">Objective</th>
                                            <th className="px-6 py-3 text-left text-[10px] font-bold text-gray-500 uppercase tracking-widest">Key Results</th>
                                            <th className="px-6 py-3 text-left text-[10px] font-bold text-gray-500 uppercase tracking-widest">KPI</th>
                                            <th className="px-6 py-3 text-left text-[10px] font-bold text-gray-500 uppercase tracking-widest">Standard (B|T)</th>
                                            <th className="px-6 py-3 text-left text-[10px] font-bold text-gray-500 uppercase tracking-widest">Trend (O|V|G|F)</th>
                                            <th className="px-6 py-3 text-left text-[10px] font-bold text-gray-500 uppercase tracking-widest">Budget (C|K)</th>
                                            <th className="px-6 py-3 text-left text-[10px] font-bold text-gray-500 uppercase tracking-widest">Status</th>
                                            <th className="px-6 py-3 text-left text-[10px] font-bold text-gray-500 uppercase tracking-widest">Remarks</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-100">
                                        {filteredObjectives.map((objective) => {
                                            const allStatuses = renderKPIStatus(objective, (kpi) => kpi.updates[0]?.achievement_status);
                                            const achievedStatus = allStatuses.length > 0 ? Math.max(...allStatuses) : 0;

                                            return (
                                                <tr key={objective.performance_objective_id} className={`${statusClasses[achievedStatus] || ''} hover:bg-gray-50/50 transition-colors`}>
                                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                        {truncateText(objective.strategy_key_result?.key_result, 2)}
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-gray-600">
                                                        {objective.performance_key_results?.map((keyResult) => (
                                                            <div key={keyResult.performance_key_results_id} className="mb-1 last:mb-0">
                                                                {truncateText(keyResult.key_result, 2)}
                                                            </div>
                                                        ))}
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-gray-600">
                                                        {renderKPICell(objective, (kpi) => (
                                                            <div className="mb-2 last:mb-0">
                                                                <div className="font-medium text-gray-800">{truncateText(kpi.key_performance_indicator, 2)}</div>
                                                                <div className="text-[10px] text-gray-500 mt-0.5">W: {kpi.kpi_weightage}%</div>
                                                            </div>
                                                        ))}
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-gray-500 font-mono">
                                                        {renderKPICell(objective, (kpi) => (
                                                            <div className="text-xs">{truncateText(kpi.base_line_value, 2)} | {truncateText(kpi.target_value, 2)}</div>
                                                        ))}
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-gray-500 font-mono">
                                                        {renderKPICell(objective, (kpi) => (
                                                            <div className="text-xs">{kpi.trend_value_outstanding}|{kpi.trend_value_very_good}|{kpi.trend_value_good}|{kpi.trend_value_fair}</div>
                                                        ))}
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-gray-500 font-mono">
                                                        {renderKPICell(objective, (kpi) => (
                                                            <div className="text-xs">{kpi.current_budget} | {kpi.capital_budget}</div>
                                                        ))}
                                                    </td>
                                                    <td className="px-6 py-4 text-sm">
                                                        {renderKPICell(objective, (kpi) => (
                                                            <div className="font-semibold text-primary">{kpi?.updates?.length > 0 ? kpi.updates[0].achieved_value : '-'}</div>
                                                        ))}
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-gray-500 italic">
                                                        {renderKPICell(objective, (kpi) => (
                                                            <div className="max-w-[150px] truncate">{kpi?.updates?.length > 0 ? kpi.updates[0].remarks : '-'}</div>
                                                        ))}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        ) : selectedFinancialYearId ? (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <Search className="w-12 h-12 text-gray-200 mb-3" />
                                <p className="text-sm font-medium text-gray-900">No objectives found</p>
                                <p className="text-xs text-gray-500 mt-1">Try adjusting your filters or department selection.</p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <Filter className="w-12 h-12 text-gray-200 mb-3" />
                                <p className="text-sm font-medium text-gray-900">Start by selecting filters</p>
                                <p className="text-xs text-gray-500 mt-1">Select a plan and financial year to view the data table.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}