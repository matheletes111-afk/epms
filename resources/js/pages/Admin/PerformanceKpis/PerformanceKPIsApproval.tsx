import React, { useState, useEffect } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

export default function PerformanceKPIsApproval() {
    const { props } = usePage();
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

    // Status badge component
    const StatusBadge = ({ status }) => (
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
            ${status === 'Completed' ? 'bg-green-100 text-green-800' :
                status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'}`}>
            {status}
        </span>
    );

    // Progress bar component
    const ProgressBar = ({ progress }) => (
        <>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                    className="bg-blue-600 h-2.5 rounded-full"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
            <span className="text-xs">{progress}%</span>
        </>
    );

    const truncateText = (text, maxWords) => {
        if (!text) return '';
        const words = text.split(' ');
        if (words.length <= maxWords) return text;
        return words.slice(0, maxWords).join(' ') + '...';
    };

   
    
    

    const handleReviewKpi = (
        performanceKpiId,
        department_id,
        division_id,
        plan_id,
        financial_year_id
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
    
    


    return (
        <AppLayout>
            <Head title="KPIs Plan List" />
            <div className="flex h-full flex-col gap-4 p-4">
                <h1 className="text-2xl font-bold">KPIs Plan List</h1>

                {/* Display selected filters */}
                <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label className="font-medium">Department :</Label>
                            <p>{department_name}</p>
                        </div>
                        <div>
                            <Label className="font-medium">Division :</Label>
                            <p>{division_name}</p>
                        </div>
                        <div>
                            <Label className="font-medium">Plan :</Label>
                            <p>{plan_name}</p>
                        </div>
                        <div>
                            <Label className="font-medium">Financial Year :</Label>
                            <p>{financial_year}</p>
                        </div>
                    </div>
                </div>

                {/* Objectives Table */}
                {objectives.length > 0 ? (
                    <div className="mt-6">
                        <div className="border rounded-lg overflow-hidden">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Objective
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Key Results
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            KPI
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Performance Standard
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Trend Value
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Approved Budget (Nu. Million)
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Created On
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Progress
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {objectives.map((objective) => (
                                        <tr key={objective.performance_objective_id}>
                                            {/* Strategy Key Result (Objective) */}
                                            <td className="px-6 py-4 text-sm text-gray-900">
                                                {objective.strategy_key_result?.key_result}
                                            </td>

                                            {/* Key Results */}
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {objective.performance_key_results?.map((keyResult) => (
                                                    <div key={keyResult.performance_key_results_id}>
                                                        {truncateText(keyResult.key_result, 5)}
                                                    </div>
                                                ))}
                                            </td>

                                            {/* KPIs with Weight, Target, Baseline */}
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {objective.performance_key_results?.map((keyResult) =>
                                                    keyResult.performance_kpis?.map((kpi) => (
                                                        <div key={kpi.performance_kpis_id} className="mb-2">
                                                            <div className="font-medium">
                                                                {truncateText(kpi.key_performance_indicator, 5)}
                                                            </div>
                                                            <div className="text-xs text-gray-600">
                                                                Weight: {kpi.kpi_weightage}% | Target: {kpi.target_value} ({kpi.target_description}) | Baseline: {kpi.base_line_value} ({kpi.baseline_description})
                                                            </div>
                                                        </div>
                                                    ))
                                                )}
                                            </td>

                                            {/* Performance Standard */}
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {objective.performance_key_results?.map((keyResult) =>
                                                    keyResult.performance_kpis?.map((kpi) => (
                                                        <div key={kpi.performance_kpis_id} className="text-xs text-gray-600 mb-2">
                                                            <strong>Baseline:</strong> {kpi.base_line_value} {kpi.baseline_description ? `(${kpi.baseline_description})` : ''} <br />
                                                            <strong>Target:</strong> {kpi.target_value} {kpi.target_description ? `(${kpi.target_description})` : ''}
                                                        </div>
                                                    ))
                                                )}
                                            </td>

                                            {/* Trend Values */}
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {objective.performance_key_results?.map((keyResult) =>
                                                    keyResult.performance_kpis?.map((kpi) => (
                                                        <div key={kpi.performance_kpis_id} className="text-xs text-gray-600 mb-2">
                                                            {kpi.trend_value_outstanding} | {kpi.trend_value_very_good} |
                                                            {kpi.trend_value_good} | {kpi.trend_value_fair}
                                                        </div>
                                                    ))
                                                )}
                                            </td>

                                            {/* Budgets */}
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {objective.performance_key_results?.map((keyResult) =>
                                                    keyResult.performance_kpis?.map((kpi) => (
                                                        <div key={kpi.performance_kpis_id} className="text-xs text-gray-600 mb-2">
                                                            {kpi.current_budget} | {kpi.capital_budget}
                                                        </div>
                                                    ))
                                                )}
                                            </td>

                                            {/* Status - Now showing KPI status instead of objective status */}
                                            {/* <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {objective.performance_key_results?.map((keyResult) =>
                                                    keyResult.performance_kpis?.map((kpi) => (
                                                        <div key={kpi.performance_kpis_id} className="mb-2">
                                                            <StatusBadge status={kpi.review_status || 'Pending'} />
                                                        </div>
                                                    ))
                                                )}
                                            </td> */}

                                              {/* Status - Now showing KPI status instead of objective status */}
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {objective.performance_key_results?.map((keyResult) =>
                                                    keyResult.performance_kpis?.map((kpi) => (
                                                        <div key={kpi.performance_kpis_id} className="mb-2">
                                                            <StatusBadge status={kpi.created_on || 'Pending'} />
                                                        </div>
                                                    ))
                                                )}
                                            </td>

                                            {/* Progress - Now showing KPI progress instead of objective progress */}
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {objective.performance_key_results?.map((keyResult) =>
                                                    keyResult.performance_kpis?.map((kpi) => (
                                                        <div key={kpi.performance_kpis_id} className="mb-2">
                                                            <ProgressBar progress={kpi.progress || 0} />
                                                        </div>
                                                    ))
                                                )}
                                            </td>

                                            {/* Action Button - Now per KPI */}
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {objective.performance_key_results?.map((keyResult) =>
                                                    keyResult.performance_kpis?.map((kpi) => {
                                                        return (
                                                            <div key={kpi.performance_kpis_id} className="mb-2">
                                                                <Button
                                                                    size="sm"
                                                                    variant="outline"
                                                                    onClick={() => handleReviewKpi(
                                                                        kpi.performance_kpis_id,  // This becomes performanceKpi in route
                                                                        department_id,    // department_id
                                                                        division_id,      // division_id
                                                                        plan_id,          // plan_id
                                                                        financial_year_id  // financial_year_id
                                                                    )}
                                                                    disabled={kpi.review_status === 'approved'}
                                                                >
                                                                    {kpi.review_status === 'approved' ? 'Approved' : 'View'}
                                                                     {/* {kpi.performance_kpis_id}{department_id}{division_id}{plan_id}{financial_year_id} */}
                                                                </Button>
                                                            </div>
                                                        );
                                                    })
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <div className="mt-6 p-4 bg-gray-50 rounded-lg text-center text-gray-500">
                        No objectives found for the selected criteria
                    </div>
                )}

                {/* Action Buttons */}
                {/* <div className="flex justify-end gap-4 mt-4">
                    <Button
                        onClick={() => {
                            // Handle bulk approval
                            console.log('Submit all for approval');
                        }}
                    >
                        Submit All For Approval
                    </Button>
                    <Button variant="outline" onClick={() => window.history.back()}>
                        Back
                    </Button>
                </div> */}
            </div>
        </AppLayout>
    );
}