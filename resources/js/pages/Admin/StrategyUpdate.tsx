import { useState, useEffect } from 'react';
import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { Pencil, Plus, Trash, RefreshCw, Eye, X } from "lucide-react";

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Update Achievement', href: '/settings/appearance' },
];

export default function StrategyUpdate({ fiveYearPlans }) {
  const [selectedPlanId, setSelectedPlanId] = useState(
    fiveYearPlans.length > 0 ? fiveYearPlans[0].five_year_plan_id : ""
  );
  const [selectedTab, setSelectedTab] = useState<"objective" | "keyResult" | "kpi">("objective");
  const [selectedObjectiveId, setSelectedObjectiveId] = useState("");
  const [selectedKeyResultId, setSelectedKeyResultId] = useState("");
  const [filteredKeyResults, setFilteredKeyResults] = useState([]);
  const [filteredKPIs, setFilteredKPIs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedCell, setSelectedCell] = useState(null);

  const selectedPlan = fiveYearPlans.find(plan => plan.five_year_plan_id == selectedPlanId);

  const statusClasses: Record<number, string> = {
    1: 'bg-green-100',
    2: 'bg-orange-100',
    3: 'bg-red-100',
  };

  const statusLabel = (s: number) => (["N/A", "Achieved", "On Track", "At Risk"][s] || "N/A");

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this item?")) {
      router.delete(route('strategy-update.destroy', id), {
        onSuccess: () => {
          console.log("Deleted Successfully");
        },
        onError: (errors: any) => {
          console.error("Delete Error:", errors);
        }
      });
    }
  };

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

  // Fetch key results when an objective is selected
  const fetchKeyResultsByObjective = async () => {
    if (selectedObjectiveId && selectedPlanId) {
      setIsLoading(true);
      setError("");
      setSelectedKeyResultId(""); // Reset key result selection

      try {
        const response = await fetch(
          route('key-results.by-objective', {
            planId: selectedPlanId,
            obj: selectedObjectiveId
          })
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Handle both Inertia and plain JSON responses
        if (data.data !== undefined) {
          // Plain JSON response with data property
          setFilteredKeyResults(data.data || []);
        } else if (Array.isArray(data)) {
          // Direct array response
          setFilteredKeyResults(data);
        } else {
          // Other response format
          setFilteredKeyResults([]);
        }
      } catch (err) {
        console.error("Failed to fetch key results:", err);
        setError("Failed to load key results. Please try again.");
        setFilteredKeyResults([]);
      } finally {
        setIsLoading(false);
      }
    } else {
      // Reset to show all key results when no objective is selected
      if (selectedPlan) {
        const allKeyResults = selectedPlan.objectives.flatMap(obj =>
          (obj.key_results || []).map(kr => ({ ...kr, objective_title: obj.objective }))
        );
        setFilteredKeyResults(allKeyResults);
      }
    }
  };

  // Fetch KPIs when a key result is selected
  const fetchKPIsByKeyResult = async () => {
    if (selectedKeyResultId && selectedPlanId && selectedObjectiveId) {
      setIsLoading(true);
      setError("");

      try {
        const response = await fetch(
          route('kpis.by-keyresult', {
            planId: selectedPlanId,
            objectiveId: selectedObjectiveId,
            keyResultId: selectedKeyResultId
          })
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Handle both Inertia and plain JSON responses
        if (data.data !== undefined) {
          setFilteredKPIs(data.data || []);
        } else if (Array.isArray(data)) {
          setFilteredKPIs(data);
        } else {
          setFilteredKPIs([]);
        }
      } catch (err) {
        console.error("Failed to fetch KPIs:", err);
        setError("Failed to load KPIs. Please try again.");
        setFilteredKPIs([]);
      } finally {
        setIsLoading(false);
      }
    } else {
      // Reset to show all KPIs when no key result is selected
      if (selectedPlan) {
        const allKPIs = selectedPlan.objectives.flatMap(obj =>
          (obj.key_results || []).flatMap(kr =>
            (kr.kpis || []).map(kpi => ({
              ...kpi,
              objective_title: obj.objective,
              key_result_title: kr.key_result
            }))
          )
        );
        setFilteredKPIs(allKPIs);
      }
    }
  };

  useEffect(() => {
    fetchKeyResultsByObjective();
  }, [selectedObjectiveId, selectedPlanId]);

  useEffect(() => {
    fetchKPIsByKeyResult();
  }, [selectedKeyResultId, selectedPlanId, selectedObjectiveId]);

  // Update filtered data when plan changes
  useEffect(() => {
    setSelectedObjectiveId(""); // Reset objective filter when plan changes
    setSelectedKeyResultId(""); // Reset key result filter when plan changes

    if (selectedPlan) {
      const allKeyResults = selectedPlan.objectives.flatMap(obj =>
        (obj.key_results || []).map(kr => ({ ...kr, objective_title: obj.objective }))
      );
      setFilteredKeyResults(allKeyResults);

      const allKPIs = selectedPlan.objectives.flatMap(obj =>
        (obj.key_results || []).flatMap(kr =>
          (kr.kpis || []).map(kpi => ({
            ...kpi,
            objective_title: obj.objective,
            key_result_title: kr.key_result
          }))
        )
      );
      setFilteredKPIs(allKPIs);
    }
  }, [selectedPlan]);

  return (
    <AppLayout>
      <Head title="Strategy Progress Update" />

      <div className="p-6 space-y-6">
        {/* Plan Selector */}
        <h2 className="text-lg font-semibold mb-4">Strategy Progress Update</h2>

        <div className="bg-white p-4 rounded-lg shadow-sm border">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="fiveYearPlan" className="font-semibold">Five Year Plan:</label>
            <select
              id="fiveYearPlan"
              className="border px-3 py-2 rounded-md w-full sm:w-auto"
              value={selectedPlanId}
              onChange={(e) => setSelectedPlanId(e.target.value)}
            >
              {fiveYearPlans.map((plan: any) => (
                <option key={plan.five_year_plan_id} value={plan.five_year_plan_id}>
                  {plan.five_year_plan_name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* ====== UPPER MAIN KPI TABLE ====== */}
        <div className="bg-white p-4 rounded-lg shadow-sm border">
          <h2 className="text-lg font-bold mb-4">Strategy Overview</h2>
          <div className="overflow-x-auto">
            <Table className="min-w-[800px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="whitespace-pre-wrap break-words">Objective</TableHead>
                  <TableHead className="whitespace-pre-wrap break-words">Key Results</TableHead>
                  <TableHead className="whitespace-pre-wrap break-words">KPI</TableHead>
                  <TableHead className="whitespace-pre-wrap break-words">Performance Standard</TableHead>
                  <TableHead className="whitespace-pre-wrap break-words">Achievement</TableHead>
                  <TableHead className="whitespace-pre-wrap break-words">Remarks</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedPlan && selectedPlan.objectives && selectedPlan.objectives.length > 0 ? (
                  selectedPlan.objectives.map((objective: any) => (
                    <React.Fragment key={objective.id}>
                      {(objective.key_results || []).flatMap((kr: any) =>
                        (kr.kpis || []).map((kpi: any, kpiIndex: number) => {
                          const achievedStatus = kpi.strategy_update?.[0]?.achieved_status || 0;
                          return (
                            <TableRow
                              key={`${objective.id}-${kr.id}-${kpi.id}-${kpiIndex}`}
                              className={`${statusClasses[achievedStatus] || ''}`}
                            >
                              <TableCell className="whitespace-pre-wrap break-words group">
                                {truncateByWords(objective.objective, 5)}
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleViewFullContent(objective.objective, "Objective")}
                                  className="opacity-70 group-hover:opacity-100 transition-opacity ml-2 flex-shrink-0"
                                  title="View full content"
                                >
                                  <Eye className="w-3 h-3" />
                                </Button>
                              </TableCell>
                              <TableCell className="whitespace-pre-wrap break-words group">
                                {truncateByWords(kr.key_result, 5)}
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleViewFullContent(kr.key_result, "Key Result")}
                                  className="opacity-70 group-hover:opacity-100 transition-opacity ml-2 flex-shrink-0"
                                  title="View full content"
                                >
                                  <Eye className="w-3 h-3" />
                                </Button>
                              </TableCell>
                              <TableCell className="whitespace-pre-wrap break-words group">
                                {truncateByWords(kpi.kpi, 5)}
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleViewFullContent(kpi.kpi, "KPI")}
                                  className="opacity-70 group-hover:opacity-100 transition-opacity ml-2 flex-shrink-0"
                                  title="View full content"
                                >
                                  <Eye className="w-3 h-3" />
                                </Button>
                              </TableCell>
                              <TableCell className="whitespace-pre-wrap break-words">
                                {kpi.baseline} | {kpi.target}
                              </TableCell>
                              <TableCell className="whitespace-pre-wrap break-words">
                                {kpi.strategy_update?.length > 0
                                  ? `${kpi.strategy_update[0].achieved_value} (${statusLabel(achievedStatus)})`
                                  : "N/A"}
                              </TableCell>
                              <TableCell className="whitespace-pre-wrap break-words group">
                                {kpi.strategy_update?.length > 0
                                  ? truncateByWords(kpi.strategy_update[0].update_remarks, 5)
                                  : "No Achievement"}
                                {kpi.strategy_update?.length > 0 && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleViewFullContent(kpi.strategy_update[0].update_remarks, "Remarks")}
                                    className="opacity-70 group-hover:opacity-100 transition-opacity ml-2 flex-shrink-0"
                                    title="View full content"
                                  >
                                    <Eye className="w-3 h-3" />
                                  </Button>
                                )}
                              </TableCell>
                              <TableCell>
                                <div className="flex flex-wrap gap-2">
                                  <Link href={route('strategy-update.show', kpi.id)}>
                                    <Button variant="link" className="px-1">Update</Button>
                                  </Link>
                                  <Link href={route('strategys.review.show', kpi.id)}>
                                    <Button variant="link" className="px-1">Review</Button>
                                  </Link>
                                </div>
                              </TableCell>
                            </TableRow>
                          );
                        })
                      )}
                    </React.Fragment>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center">No Objectives for this plan</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Modal for displaying full content */}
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
                <Button onClick={() => setShowModal(false)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        )}

        
      </div>
    </AppLayout>
  );
}