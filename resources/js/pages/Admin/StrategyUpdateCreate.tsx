import { useState, useEffect } from 'react';
import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { Pencil, Plus, Trash, RefreshCw, Eye, X, MoreVerticalIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Update Achievement', href: '/settings/appearance' },
];

export default function StrategyUpdate({ fiveYearPlans, allFiveYearPlans, allFiscalYears, selectedFiveYearPlan, selectedFiscalYear }) {
  const [selectedPlanId, setSelectedPlanId] = useState(selectedFiveYearPlan || (fiveYearPlans.length > 0 ? fiveYearPlans[0].five_year_plan_id : ""));
  const [selectedFiscalYearId, setSelectedFiscalYearId] = useState(selectedFiscalYear || "");

  // Reset fiscal year if plan changes
  useEffect(() => {
    setSelectedFiscalYearId("");
  }, [selectedPlanId]);

  const handleFilterChange = () => {
    router.get(route('create-strategy-plan'), {
      fiveyearplan: selectedPlanId,
      fiscal_year: selectedFiscalYearId
    });
  };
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
        <h2 className="text-lg font-semibold mb-4">Create Strategy Plan</h2>

        {/* Filters */}
        <div className="flex gap-4 p-4 bg-white rounded-lg shadow border mb-6 items-end">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Five Year Plan</label>
            <select
              value={selectedPlanId}
              onChange={(e) => setSelectedPlanId(e.target.value)}
              className="border rounded-md px-3 py-2 w-64"
            >
              {allFiveYearPlans.map((plan: any) => (
                <option key={plan.five_year_plan_id} value={plan.five_year_plan_id}>
                  {plan.five_year_plan_name}
                </option>
              ))}
            </select>
          </div>
          {/* <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Fiscal Year</label>
            <select
              value={selectedFiscalYearId}
              onChange={(e) => setSelectedFiscalYearId(e.target.value)}
              className="border rounded-md px-3 py-2 w-64"
            >
              <option value="">Select Fiscal Year</option>
              {allFiscalYears.map((fy: any) => (
                <option key={fy.fiscal_year_id} value={fy.fiscal_year_id}>
                  {fy.fiscal_year}
                </option>
              ))}
            </select>
          </div> */}
          <Button onClick={handleFilterChange}>Apply Filters</Button>
        </div>

        {/* ====== LOWER DETAILED VIEW ====== */}
        <div className="bg-white rounded-lg shadow border">
          <div className="flex border-b">
            {(["objective", "keyResult", "kpi"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors duration-200 
          ${selectedTab === tab
                    ? 'border-blue-600 text-blue-600 bg-blue-50'
                    : 'border-transparent text-gray-500 hover:text-blue-600 hover:bg-gray-50'
                  }`}
              >
                {tab === "objective" && "Objectives"}
                {tab === "keyResult" && "Key Results"}
                {tab === "kpi" && "KPIs"}
              </button>
            ))}
          </div>

          <div className="p-4">
            {/* ---- Objective Tab ---- */}
            {selectedTab === "objective" && (
              <div>
                <div className="mb-4 flex justify-end">
                  <Link href={route('objectives.create')}>
                    <Button
                      size="sm"
                      variant="outline"
                      aria-label="Create Objective"
                      className="flex items-center gap-2 border-none bg-transparent shadow-none hover:bg-blue-50"
                    >
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500">
                        <Plus className="w-4 h-4 text-white" />
                      </span>
                      <span className="text-blue-600 font-semibold">ADD</span>
                    </Button>
                  </Link>
                </div>
                <div className="overflow-x-auto">
                  <Table className="min-w-[600px]">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Objective Title</TableHead>
                        <TableHead>Objective Description</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedPlan?.objectives?.map((obj: any) => (
                        <TableRow key={obj.id}>
                          <TableCell className="whitespace-pre-wrap break-words group">
                            {truncateByWords(obj.objective, 5)}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleViewFullContent(obj.objective, "Objective")}
                              className="opacity-70 group-hover:opacity-100 transition-opacity ml-2 flex-shrink-0"
                              title="View full content"
                            >
                              <Eye className="w-3 h-3" />
                            </Button>
                          </TableCell>
                          <TableCell className="whitespace-pre-wrap break-words group">
                            {obj.objective_desc ? truncateByWords(obj.objective_desc, 5) : "No description"}
                            {obj.objective_desc && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleViewFullContent(obj.objective_desc, "Objective Description")}
                                className="opacity-70 group-hover:opacity-100 transition-opacity ml-2 flex-shrink-0"
                                title="View full content"
                              >
                                <Eye className="w-3 h-3" />
                              </Button>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-2 items-center">
                              <Link href={route('objectives.edit', obj.id)}>
                                <Button variant="link" className="px-1 flex items-center gap-1">
                                  <Pencil size={14} />
                                </Button>
                              </Link>
                              <button
                                aria-label="Delete"
                                onClick={() => handleDelete(obj.id)}
                                className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                type="button"
                              >
                                <Trash className="w-4 h-4 text-gray-500" />
                              </button>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" className="h-8 w-8 p-0">
                                    <MoreVerticalIcon className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem
                                    onClick={() => {
                                      setSelectedTab("keyResult");
                                      setSelectedObjectiveId(obj.id);
                                    }}
                                  >
                                    View Key Results
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}

            {/* ---- Key Result Tab ---- */}
            {selectedTab === "keyResult" && (
              <div>
                <div className="mb-4 flex justify-start gap-4 items-center">
                  <label htmlFor="objectiveFilter" className="font-medium">Filter by Objective:</label>
                  <select
                    id="objectiveFilter"
                    value={selectedObjectiveId}
                    onChange={(e) => setSelectedObjectiveId(e.target.value)}
                    className="border px-3 py-2 rounded-md"
                  >
                    <option value="">All Objectives</option>
                    {selectedPlan?.objectives?.map((obj: any) => (
                      <option key={obj.id} value={obj.id}>{obj.objective}</option>
                    ))}
                  </select>

                  <Button
                    onClick={fetchKeyResultsByObjective}
                    disabled={isLoading}
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    {isLoading ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <RefreshCw className="w-4 h-4" />
                    )}
                    Refresh
                  </Button>

                  {isLoading && <span className="text-blue-500">Loading...</span>}
                </div>

                {selectedObjectiveId && (
                  <div className="mb-4 p-3 bg-blue-50 rounded-md border border-blue-200">
                    <span className="font-medium">Selected Objective: </span>
                    {selectedPlan?.objectives?.find((obj: any) => obj.id == selectedObjectiveId)?.objective || "N/A"}
                  </div>
                )}

                {error && (
                  <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
                    {error}
                  </div>
                )}

                <div className="mb-4 flex justify-end">
                  <Link href={route('keyresults.create')}>
                    <Button
                      size="sm"
                      variant="outline"
                      aria-label="Create Key Result"
                      className="flex items-center gap-2 border-none bg-transparent shadow-none hover:bg-blue-50"
                    >
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500">
                        <Plus className="w-4 h-4 text-white" />
                      </span>
                      <span className="text-blue-600 font-semibold">ADD</span>
                    </Button>
                  </Link>
                </div>
                <div className="overflow-x-auto">
                  <Table className="min-w-[700px]">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Key Result Title</TableHead>
                        <TableHead>Key Result Description</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredKeyResults.length > 0 ? (
                        filteredKeyResults.map((kr: any) => (
                          <TableRow key={kr.id}>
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
                              {kr.key_result_desc ? truncateByWords(kr.key_result_desc, 5) : "No description"}
                              {kr.key_result_desc && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleViewFullContent(kr.key_result_desc, "Key Result Description")}
                                  className="opacity-70 group-hover:opacity-100 transition-opacity ml-2 flex-shrink-0"
                                  title="View full content"
                                >
                                  <Eye className="w-3 h-3" />
                                </Button>
                              )}
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-wrap gap-2 items-center">
                                <Link href={route('keyresults.edit', kr.id)}>
                                  <Button variant="link" className="px-1 flex items-center gap-1">
                                    <Pencil size={14} />
                                  </Button>
                                </Link>
                                <button
                                  aria-label="Delete"
                                  onClick={() => handleDelete(kr.id)}
                                  className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                  type="button"
                                >
                                  <Trash className="w-4 h-4 text-gray-500" />
                                </button>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                      <MoreVerticalIcon className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem
                                      onClick={() => {
                                        setSelectedTab("kpi");
                                        setSelectedObjectiveId(kr.objective_id);
                                        setSelectedKeyResultId(kr.id);
                                      }}
                                    >
                                      View KPIs
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center">
                            {isLoading ? 'Loading key results...' : 'No key results found'}
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}

            {/* ---- KPI Tab ---- */}
            {selectedTab === "kpi" && (
              <div>
                <div className="mb-4 flex flex-wrap gap-4 items-center">
                  <div className="flex flex-col">
                    <label htmlFor="kpiObjectiveFilter" className="font-medium mb-1">Filter by Objective:</label>
                    <select
                      id="kpiObjectiveFilter"
                      value={selectedObjectiveId}
                      onChange={(e) => setSelectedObjectiveId(e.target.value)}
                      className="border px-3 py-2 rounded-md"
                    >
                      <option value="">All Objectives</option>
                      {selectedPlan?.objectives?.map((obj: any) => (
                        <option key={obj.id} value={obj.id}>{obj.objective}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="kpiKeyResultFilter" className="font-medium mb-1">Filter by Key Result:</label>
                    <select
                      id="kpiKeyResultFilter"
                      value={selectedKeyResultId}
                      onChange={(e) => setSelectedKeyResultId(e.target.value)}
                      className="border px-3 py-2 rounded-md"
                      disabled={!selectedObjectiveId || filteredKeyResults.length === 0}
                    >
                      <option value="">All Key Results</option>
                      {filteredKeyResults.map((kr: any) => (
                        <option key={kr.id} value={kr.id}>{kr.key_result}</option>
                      ))}
                    </select>
                  </div>

                  <Button
                    onClick={fetchKPIsByKeyResult}
                    disabled={isLoading}
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2 mt-5"
                  >
                    {isLoading ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <RefreshCw className="w-4 h-4" />
                    )}
                    Refresh
                  </Button>

                  {isLoading && <span className="text-blue-500 mt-5">Loading...</span>}
                </div>

                {(selectedObjectiveId || selectedKeyResultId) && (
                  <div className="mb-4 p-3 bg-blue-50 rounded-md border border-blue-200">
                    {selectedObjectiveId && (
                      <div className="mb-2">
                        <span className="font-medium">Selected Objective: </span>
                        {selectedPlan?.objectives?.find((obj: any) => obj.id == selectedObjectiveId)?.objective || "N/A"}
                      </div>
                    )}
                    {selectedKeyResultId && (
                      <div>
                        <span className="font-medium">Selected Key Result: </span>
                        {filteredKeyResults.find((kr: any) => kr.id == selectedKeyResultId)?.key_result || "N/A"}
                      </div>
                    )}
                  </div>
                )}

                {error && (
                  <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
                    {error}
                  </div>
                )}

                <div className="mb-4 flex justify-end">
                  <Link href={route('kpis.create')}>
                    <Button
                      size="sm"
                      variant="outline"
                      aria-label="Create KPI"
                      className="flex items-center gap-2 border-none bg-transparent shadow-none hover:bg-blue-50"
                    >
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500">
                        <Plus className="w-4 h-4 text-white" />
                      </span>
                      <span className="text-blue-600 font-semibold">ADD</span>
                    </Button>
                  </Link>
                </div>
                <div className="overflow-x-auto">
                  <Table className="min-w-[800px]">
                    <TableHeader>
                      <TableRow>
                        <TableHead>KPI</TableHead>
                        <TableHead>KPI Description</TableHead>
                        <TableHead>BaseLine</TableHead>
                        <TableHead>BaseLine Year</TableHead>
                        <TableHead>Target</TableHead>
                        <TableHead>Target Year</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredKPIs.length > 0 ? (
                        filteredKPIs.map((kpi: any) => (
                          <TableRow key={kpi.id}>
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
                            <TableCell className="whitespace-pre-wrap break-words group">
                              {kpi.kpi_desc ? truncateByWords(kpi.kpi_desc, 5) : "No description"}
                              {kpi.kpi_desc && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleViewFullContent(kpi.kpi_desc, "KPI Description")}
                                  className="opacity-70 group-hover:opacity-100 transition-opacity ml-2 flex-shrink-0"
                                  title="View full content"
                                >
                                  <Eye className="w-3 h-3" />
                                </Button>
                              )}
                            </TableCell>
                            <TableCell className="whitespace-pre-wrap break-words">{kpi.baseline || "No baseline"}</TableCell>
                            <TableCell className="whitespace-pre-wrap break-words">{kpi.baseline_year || "No baseline year"}</TableCell>
                            <TableCell className="whitespace-pre-wrap break-words">{kpi.target || "No target"}</TableCell>
                            <TableCell className="whitespace-pre-wrap break-words">{kpi.target_year || "No target year"}</TableCell>
                            <TableCell>
                              <div className="flex flex-wrap gap-2">
                                <Link href={route('strategy-update.show', kpi.id)}>
                                  <Button variant="link" className="px-1 flex items-center gap-1">
                                    <Pencil size={14} />
                                  </Button>
                                </Link>
                                <button
                                  aria-label="Delete"
                                  onClick={() => handleDelete(kpi.id)}
                                  className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                                  type="button"
                                >
                                  <Trash className="w-4 h-4 text-gray-500" />
                                </button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center">
                            {isLoading ? 'Loading KPIs...' : 'No KPIs found'}
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}