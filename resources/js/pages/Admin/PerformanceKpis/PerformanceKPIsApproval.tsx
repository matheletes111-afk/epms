import React, { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Eye, X } from 'lucide-react';

export default function PerformanceKPIsApproval() {
    const { props } = usePage<any>();
    const {
        department_id,
        department_name,
        division_name,
        plan_name,
        financial_year,
        division_id,
        plan_id,
        financial_year_id,
        objectives = []
    } = props;

    // Modal state for viewing full text / details
    const [modalOpen, setModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState('');
    const [modalContent, setModalContent] = useState<any>('');

    const openObjectiveModal = (objective: any) => {
        const title = "Performance Objective Details";
        const content = (
            <div className="space-y-5">
                <div>
                    <h4 className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                        Strategic Key Result
                    </h4>
                    <p className="text-sm text-zinc-800 dark:text-zinc-200 mt-1.5 bg-zinc-50 dark:bg-zinc-900 p-3.5 rounded-lg border border-zinc-100 dark:border-zinc-800/60 leading-relaxed whitespace-pre-wrap break-words">
                        {objective.strategy_key_result?.key_result || 'N/A'}
                    </p>
                </div>
                {objective.objective_remarks && (
                    <div>
                        <h4 className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                            Remarks / Explanation
                        </h4>
                        <p className="text-sm text-zinc-700 dark:text-zinc-300 mt-1.5 bg-zinc-50 dark:bg-zinc-900 p-3.5 rounded-lg border border-zinc-100 dark:border-zinc-800/60 leading-relaxed whitespace-pre-wrap break-words">
                            {objective.objective_remarks}
                        </p>
                    </div>
                )}
            </div>
        );
        
        setModalTitle(title);
        setModalContent(content);
        setModalOpen(true);
    };

    // Status badge component
    const StatusBadge = ({ status }: { status: string }) => (
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
            ${status === 'Completed' ? 'bg-green-100 text-green-800' :
                status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'}`}>
            {status}
        </span>
    );

    // Progress bar component
    const ProgressBar = ({ progress }: { progress: number }) => (
        <>
            <div className="w-full bg-gray-200 dark:bg-zinc-700 rounded-full h-2.5">
                <div
                    className="bg-blue-600 h-2.5 rounded-full"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
            <span className="text-xs">{progress}%</span>
        </>
    );

    const truncateText = (text: string | null | undefined, maxWords: number): string => {
        if (!text) return '';
        const words = text.split(' ');
        if (words.length <= maxWords) return text;
        return words.slice(0, maxWords).join(' ') + '...';
    };

    const formatDate = (dateStr: string | null | undefined): string => {
        if (!dateStr) return 'N/A';
        try {
            return new Date(dateStr).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        } catch (e) {
            return dateStr;
        }
    };

    const handleReviewKpi = (
        performanceKpiId: any,
        department_id: any,
        division_id: any,
        plan_id: any,
        financial_year_id: any
    ) => {
        router.get(route('performance-kpis.review.submitted', [
            performanceKpiId,
            department_id,
            division_id,
            plan_id,
            financial_year_id
        ]), {}, {
            preserveScroll: true,
            onSuccess: () => {},
            onError: (errors) => {
                console.error('Routing error:', errors);
            }
        });
    };

    // Helper to flatten key results and KPIs for row-spanning
    const getKpiRows = (objective: any) => {
        const rows: any[] = [];
        objective.performance_key_results?.forEach((kr: any) => {
            const kpis = kr.performance_kpis || [];
            if (kpis.length === 0) {
                rows.push({
                    keyResult: kr,
                    kpi: null,
                    kpiCount: 1
                });
            } else {
                kpis.forEach((kpi: any, kpiIndex: number) => {
                    rows.push({
                        keyResult: kr,
                        kpi: kpi,
                        kpiIndex: kpiIndex,
                        kpiCount: kpis.length
                    });
                });
            }
        });
        return rows;
    };

    // Component to render objective cell with truncate & preview eye icon
    const ObjectiveCell = ({ objective }: { objective: any }) => {
        const text = objective.strategy_key_result?.key_result || '';
        const maxWords = 8;
        const words = text.split(/\s+/);
        const isLong = words.length > maxWords;
        
        return (
            <div className="flex items-start gap-1 justify-between">
                <span className="leading-relaxed">
                    {isLong ? words.slice(0, maxWords).join(' ') + '...' : text}
                </span>
                <Button
                    variant="ghost"
                    size="sm"
                    type="button"
                    className="p-1 h-auto text-indigo-600 hover:text-indigo-850 hover:bg-indigo-50 dark:hover:bg-zinc-800 ml-1 rounded-full cursor-pointer flex-shrink-0"
                    onClick={() => openObjectiveModal(objective)}
                    title="View full objective details"
                >
                    <Eye className="w-4 h-4" />
                </Button>
            </div>
        );
    };

    return (
        <AppLayout>
            <Head title="KPIs Plan List" />
            <div className="flex h-full flex-col gap-4 p-4">
                <h1 className="text-2xl font-bold">KPIs Plan List</h1>

                {/* Display selected filters */}
                <div className="mb-4 p-4 bg-gray-50 dark:bg-zinc-900 rounded-lg border border-gray-100 dark:border-zinc-800">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label className="font-semibold text-gray-500 dark:text-gray-400">Department:</Label>
                            <p className="text-zinc-800 dark:text-zinc-200 mt-0.5">{department_name}</p>
                        </div>
                        <div>
                            <Label className="font-semibold text-gray-500 dark:text-gray-400">Division:</Label>
                            <p className="text-zinc-800 dark:text-zinc-200 mt-0.5">{division_name}</p>
                        </div>
                        <div>
                            <Label className="font-semibold text-gray-500 dark:text-gray-400">Plan:</Label>
                            <p className="text-zinc-800 dark:text-zinc-200 mt-0.5">{plan_name}</p>
                        </div>
                        <div>
                            <Label className="font-semibold text-gray-500 dark:text-gray-400">Financial Year:</Label>
                            <p className="text-zinc-800 dark:text-zinc-200 mt-0.5">{financial_year}</p>
                        </div>
                    </div>
                </div>

                {/* Objectives Table */}
                {objectives.length > 0 ? (
                    <div className="mt-4">
                        <div className="border rounded-lg overflow-x-auto shadow-sm bg-white dark:bg-zinc-955 border-gray-200 dark:border-zinc-800">
                            <table className="min-w-[1200px] w-full divide-y divide-gray-200 dark:divide-zinc-800">
                                <thead className="bg-gray-50 dark:bg-zinc-900">
                                    <tr>
                                        <th className="w-[200px] px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            Objective
                                        </th>
                                        <th className="w-[200px] px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            Key Results
                                        </th>
                                        <th className="w-[220px] px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            KPI
                                        </th>
                                        <th className="w-[180px] px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            Performance Standard
                                        </th>
                                        <th className="w-[150px] px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            Trend Value
                                        </th>
                                        <th className="w-[160px] px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            Approved Budget (Nu. M)
                                        </th>
                                        <th className="w-[120px] px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            Created On
                                        </th>
                                        <th className="w-[130px] px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            Progress
                                        </th>
                                        <th className="w-[100px] px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white dark:bg-zinc-955 divide-y divide-gray-200 dark:divide-zinc-800">
                                    {objectives.map((objective: any) => {
                                        const kpiRows = getKpiRows(objective);
                                        const totalRows = kpiRows.length;

                                        if (totalRows === 0) {
                                            return (
                                                <tr key={objective.performance_objective_id} className="border-b dark:border-zinc-800">
                                                    <td className="px-4 py-4 text-sm text-gray-900 dark:text-zinc-200 align-top">
                                                        <ObjectiveCell objective={objective} />
                                                    </td>
                                                    <td className="px-4 py-4 text-sm text-gray-400 align-top" colSpan={8}>
                                                        No key results or KPIs found
                                                    </td>
                                                </tr>
                                            );
                                        }

                                        return kpiRows.map((rowInfo, rowIndex) => {
                                            const isFirstObjectiveRow = rowIndex === 0;
                                            const isFirstKeyResultRow = rowInfo.kpiIndex === 0;

                                            const kpi = rowInfo.kpi;
                                            const keyResult = rowInfo.keyResult;

                                            return (
                                                <tr 
                                                    key={`${objective.performance_objective_id}-${keyResult.performance_key_results_id}-${kpi?.performance_kpis_id || rowIndex}`}
                                                    className="hover:bg-gray-50 dark:hover:bg-zinc-900/50 transition-colors border-b dark:border-zinc-800"
                                                >
                                                    {/* 1. Objective Cell (Spanned) */}
                                                    {isFirstObjectiveRow && (
                                                        <td 
                                                            rowSpan={totalRows} 
                                                            className="px-4 py-4 text-sm text-gray-900 dark:text-zinc-150 border-r border-gray-100 dark:border-zinc-800 align-top break-words"
                                                        >
                                                            <ObjectiveCell objective={objective} />
                                                        </td>
                                                    )}

                                                    {/* 2. Key Result Cell (Spanned) */}
                                                    {isFirstKeyResultRow && (
                                                        <td 
                                                            rowSpan={rowInfo.kpiCount || 1} 
                                                            className="px-4 py-4 text-sm text-gray-500 dark:text-zinc-400 border-r border-gray-100 dark:border-zinc-800 align-top break-words"
                                                        >
                                                            {keyResult.key_result}
                                                        </td>
                                                    )}

                                                    {/* 3. KPI Cell */}
                                                    <td className="px-4 py-4 text-sm text-gray-500 dark:text-zinc-400 align-top break-words">
                                                        {kpi ? (
                                                            <div>
                                                                <div className="font-semibold text-gray-800 dark:text-gray-200">
                                                                    {kpi.key_performance_indicator}
                                                                </div>
                                                                {kpi.kpi_description && (
                                                                    <div className="text-xs text-gray-500 dark:text-zinc-500 mt-1 leading-relaxed">
                                                                        {kpi.kpi_description}
                                                                    </div>
                                                                )}
                                                                <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-1.5">
                                                                    Weightage: {kpi.kpi_weightage}%
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <span className="text-gray-400">N/A</span>
                                                        )}
                                                    </td>

                                                    {/* 4. Performance Standard */}
                                                    <td className="px-4 py-4 text-sm text-gray-500 dark:text-zinc-400 align-top">
                                                        {kpi ? (
                                                            <div className="text-xs space-y-1.5 leading-relaxed">
                                                                <div>
                                                                    <span className="font-semibold text-gray-700 dark:text-zinc-300">Baseline:</span>{' '}
                                                                    <span className="text-gray-600 dark:text-zinc-400">{kpi.base_line_value}</span>{' '}
                                                                    {kpi.baseline_description && (
                                                                        <span className="text-gray-400 block text-[10px]">({kpi.baseline_description})</span>
                                                                    )}
                                                                </div>
                                                                <div>
                                                                    <span className="font-semibold text-gray-700 dark:text-zinc-300">Target:</span>{' '}
                                                                    <span className="text-gray-600 dark:text-zinc-400">{kpi.target_value}</span>{' '}
                                                                    {kpi.target_description && (
                                                                        <span className="text-gray-400 block text-[10px]">({kpi.target_description})</span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <span className="text-gray-400">N/A</span>
                                                        )}
                                                    </td>

                                                    {/* 5. Trend Value */}
                                                    <td className="px-4 py-4 text-sm text-gray-500 dark:text-zinc-400 align-top whitespace-nowrap">
                                                        {kpi ? (
                                                            <div className="text-xs space-y-1 leading-relaxed">
                                                                <div className="flex justify-between gap-2">
                                                                    <span className="text-gray-400">Out:</span>
                                                                    <span className="font-medium text-gray-700 dark:text-zinc-300">{kpi.trend_value_outstanding || '0'}</span>
                                                                </div>
                                                                <div className="flex justify-between gap-2">
                                                                    <span className="text-gray-400">VG:</span>
                                                                    <span className="font-medium text-gray-700 dark:text-zinc-300">{kpi.trend_value_very_good || '0'}</span>
                                                                </div>
                                                                <div className="flex justify-between gap-2">
                                                                    <span className="text-gray-400">Good:</span>
                                                                    <span className="font-medium text-gray-700 dark:text-zinc-300">{kpi.trend_value_good || '0'}</span>
                                                                </div>
                                                                <div className="flex justify-between gap-2">
                                                                    <span className="text-gray-400">Fair:</span>
                                                                    <span className="font-medium text-gray-700 dark:text-zinc-300">{kpi.trend_value_fair || '0'}</span>
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <span className="text-gray-400">N/A</span>
                                                        )}
                                                    </td>

                                                    {/* 6. Approved Budget */}
                                                    <td className="px-4 py-4 text-sm text-gray-500 dark:text-zinc-400 align-top whitespace-nowrap">
                                                        {kpi ? (
                                                            <div className="text-xs space-y-1.5 leading-relaxed">
                                                                <div>
                                                                    <span className="text-gray-400">Current:</span>{' '}
                                                                    <span className="font-semibold text-gray-700 dark:text-zinc-300">{kpi.current_budget || '0'}</span>
                                                                </div>
                                                                <div>
                                                                    <span className="text-gray-400">Capital:</span>{' '}
                                                                    <span className="font-semibold text-gray-700 dark:text-zinc-300">{kpi.capital_budget || '0'}</span>
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <span className="text-gray-400">N/A</span>
                                                        )}
                                                    </td>

                                                    {/* 7. Created On */}
                                                    <td className="px-4 py-4 text-sm text-gray-500 dark:text-zinc-400 align-top whitespace-nowrap text-xs">
                                                        {kpi ? (
                                                            <span className="text-gray-600 dark:text-zinc-350 bg-gray-100 dark:bg-zinc-800 px-2 py-1 rounded">
                                                                {formatDate(kpi.created_on)}
                                                            </span>
                                                        ) : (
                                                            <span className="text-gray-400">N/A</span>
                                                        )}
                                                    </td>

                                                    {/* 8. Progress */}
                                                    <td className="px-4 py-4 text-sm text-gray-500 dark:text-zinc-400 align-top min-w-[120px]">
                                                        {kpi ? (
                                                            <div className="flex flex-col gap-1.5 mt-0.5">
                                                                <ProgressBar progress={kpi.progress || 0} />
                                                            </div>
                                                        ) : (
                                                            <span className="text-gray-400">N/A</span>
                                                        )}
                                                    </td>

                                                    {/* 9. Actions */}
                                                    <td className="px-4 py-4 text-sm text-gray-500 dark:text-zinc-400 align-top whitespace-nowrap">
                                                        {kpi ? (
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                type="button"
                                                                onClick={() => handleReviewKpi(
                                                                    kpi.performance_kpis_id,
                                                                    department_id,
                                                                    division_id,
                                                                    plan_id,
                                                                    financial_year_id
                                                                )}
                                                                disabled={kpi.review_status === 'approved'}
                                                                className={`shadow-none font-semibold ${kpi.review_status === 'approved' ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/20 dark:text-green-400 dark:border-green-900/55 cursor-not-allowed' : 'hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-zinc-800 hover:border-indigo-200'}`}
                                                            >
                                                                {kpi.review_status === 'approved' ? 'Approved' : 'Review'}
                                                            </Button>
                                                        ) : (
                                                            <span className="text-gray-400">N/A</span>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        });
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <div className="mt-6 p-6 bg-gray-50 dark:bg-zinc-900 border dark:border-zinc-800 rounded-lg text-center text-gray-500">
                        No objectives found for the selected criteria
                    </div>
                )}
            </div>

            {/* Modal for displaying full objective text */}
            {modalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-xl max-w-2xl w-full max-h-[85vh] overflow-hidden border border-zinc-200 dark:border-zinc-800">
                        <div className="flex justify-between items-center p-5 border-b border-zinc-150 dark:border-zinc-800">
                            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{modalTitle}</h3>
                            <button
                                onClick={() => setModalOpen(false)}
                                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors cursor-pointer"
                                aria-label="Close"
                                type="button"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-6 overflow-y-auto max-h-[60vh]">
                            {typeof modalContent === 'string' ? (
                                <p className="whitespace-pre-wrap break-words text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed bg-zinc-50 dark:bg-zinc-955 p-4 rounded-lg border border-zinc-100 dark:border-zinc-900">
                                    {modalContent}
                                </p>
                            ) : (
                                modalContent
                            )}
                        </div>
                        <div className="p-4 border-t border-zinc-150 dark:border-zinc-800 flex justify-end">
                            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white" onClick={() => setModalOpen(false)}>
                                Close
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}