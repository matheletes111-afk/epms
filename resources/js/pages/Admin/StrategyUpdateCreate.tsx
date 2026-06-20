import { useState, useEffect } from 'react';
import React from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { Pencil, Plus, Trash, RefreshCw, Eye, X, MoreVertical, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Update Achievement', href: '/settings/appearance' },
];

export default function StrategyUpdate({ 
  fiveYearPlans: initialFiveYearPlans, 
  fiveyearPlans,
  objectives,
  keyres,
  kpi,
  strategyUpdate,
  kpiData
}) {
  const fiveYearPlans = initialFiveYearPlans || fiveyearPlans || [];
  const [selectedPlanId, setSelectedPlanId] = useState(() => {
    if (fiveYearPlans.length > 0) {
      return fiveYearPlans[0].five_year_plan_id || fiveYearPlans[0].id || "";
    }
    return "";
  });
  const [selectedTab, setSelectedTab] = useState(() => {
    const urlTab = new URLSearchParams(window.location.search).get('tab');
    if (urlTab === 'keyResult' || urlTab === 'kpi') {
        return urlTab;
    }
    return 'objective';
  });
  const [selectedObjectiveId, setSelectedObjectiveId] = useState("");
  const [selectedKeyResultId, setSelectedKeyResultId] = useState("");
  const [filteredKeyResults, setFilteredKeyResults] = useState([]);
  const [filteredKPIs, setFilteredKPIs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedCell, setSelectedCell] = useState(null);

  const { data, setData, put, processing, errors } = useForm({
    five_year_plan: kpiData?.five_year_plan || '',
    objective_id: kpiData?.objective_id || '',
    keyresult_id: kpiData?.keyresult_id || '',
    kpi: kpiData?.kpi || '',
    kpi_desc: kpiData?.kpi_desc || '',
    weightage: kpiData?.weightage || '',
    baseline: kpiData?.baseline || '',
    baseline_year: kpiData?.baseline_year || '',
    target: kpiData?.target || '',
    target_year: kpiData?.target_year || '',
    data_source: kpiData?.data_source || '',
    achieved_value: strategyUpdate?.achieved_value || '',
    update_remarks: strategyUpdate?.update_remarks || '',
    achieved_status: strategyUpdate?.achieved_status || '',
  });

  const selectedPlan = fiveYearPlans.find(plan => (plan.five_year_plan_id || plan.id) == selectedPlanId);

  const statusClasses: Record<number, string> = {
    1: 'bg-green-100',
    2: 'bg-orange-100',
    3: 'bg-red-100',
  };

  const statusLabel = (s: number) => (["N/A", "Achieved", "On Track", "At Risk"][s] || "N/A");

  const handleTabClick = (tab: "objective" | "keyResult" | "kpi") => {
      setSelectedTab(tab);
      const currentUrl = new URL(window.location.href);
      currentUrl.searchParams.set('tab', tab);
      window.history.replaceState(window.history.state, '', currentUrl.toString());
  };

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
        let keyResults = [];
        if (data.data !== undefined) {
          // Plain JSON response with data property
          keyResults = data.data || [];
        } else if (Array.isArray(data)) {
          // Direct array response
          keyResults = data;
        }

        const keyResultsWithObjectiveId = keyResults.map(kr => ({
            ...kr,
            objective_id: selectedObjectiveId
        }));
        setFilteredKeyResults(keyResultsWithObjectiveId);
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
        const allKeyResults = (selectedPlan.objectives || []).flatMap(obj =>
          (obj.key_results || []).map(kr => ({ ...kr, objective_id: obj.id, objective_title: obj.objective }))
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
        const allKPIs = (selectedPlan.objectives || []).flatMap(obj =>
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
      const allKeyResults = (selectedPlan.objectives || []).flatMap(obj =>
        (obj.key_results || []).map(kr => ({ ...kr, objective_id: obj.id, objective_title: obj.objective }))
      );
      setFilteredKeyResults(allKeyResults);

      const allKPIs = (selectedPlan.objectives || []).flatMap(obj =>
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

  if (kpiData) {
    const FiveYearPlanList = fiveYearPlans;
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('strategys.update', kpiData.id));
    };

    return (
        <AppLayout>
            <Head title="Update KPI Achievement" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex justify-end">
                    <Link href={route('create-strategy-plan', { tab: 'kpi' })} className='text-indigo-500 underline'>Cancel</Link>
                </div>
                <div className="border-sidebar-border/70 dark:border-sidebar-border relative min-h-[100vh] flex-2 overflow-hidden rounded-xl border md:min-h-min bg-white shadow p-6">
                    <h2 className="text-xl font-bold mb-6 text-gray-800 font-sans">Update KPI Achievement</h2>
                    <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                        
                        {/* Five Year Plan & Objective */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="five_year_plan" className="text-gray-600 font-sans font-semibold">Five Year Plan</Label>
                                <Input
                                    id="five_year_plan"
                                    type="text"
                                    value={FiveYearPlanList.find(obj => String(obj.five_year_plan_id || obj.id) === String(data.five_year_plan))?.five_year_plan_name || 'N/A'}
                                    disabled
                                    className="bg-gray-50 cursor-not-allowed font-sans"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="objective" className="text-gray-600 font-sans font-semibold">Objective</Label>
                                <Input
                                    id="objective"
                                    type="text"
                                    value={
                                        (objectives?.data || objectives || []).find((obj: any) => String(obj.id) === String(data.objective_id))?.objective ||
                                        (objectives?.data || objectives || []).find((obj: any) => String(obj.id) === String(data.objective_id))?.objective_title || 'N/A'
                                    }
                                    disabled
                                    className="bg-gray-50 cursor-not-allowed font-sans"
                                />
                            </div>
                        </div>

                        {/* Key Result */}
                        <div className="grid grid-cols-1 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="keyresult" className="text-gray-600 font-sans font-semibold">Key Result</Label>
                                <Input
                                    id="keyresult"
                                    type="text"
                                    value={(keyres?.data || keyres || []).find((obj: any) => String(obj.id) === String(data.keyresult_id))?.key_result || 'N/A'}
                                    disabled
                                    className="bg-gray-50 cursor-not-allowed font-sans"
                                />
                            </div>
                        </div>

                        {/* KPI & Description */}
                        <div className="grid grid-cols-1 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="kpi" className="text-gray-600 font-sans font-semibold">Key Performance Indicator</Label>
                                <Input
                                    id="kpi"
                                    type="text"
                                    value={data.kpi}
                                    disabled
                                    className="bg-gray-50 cursor-not-allowed font-sans"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="kpi_desc" className="text-gray-600 font-sans font-semibold">Key Performance Indicator Description</Label>
                                <Input
                                    id="kpi_desc"
                                    type="text"
                                    value={data.kpi_desc}
                                    disabled
                                    className="bg-gray-50 cursor-not-allowed font-sans"
                                />
                            </div>
                        </div>

                        {/* Weightage, Baseline & Baseline Year */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="weightage" className="text-gray-600 font-sans font-semibold">Weightage</Label>
                                <Input
                                    id="weightage"
                                    type="text"
                                    value={data.weightage}
                                    disabled
                                    className="bg-gray-50 cursor-not-allowed font-sans"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="baseline" className="text-gray-600 font-sans font-semibold">Baseline</Label>
                                <Input
                                    id="baseline"
                                    type="text"
                                    value={data.baseline}
                                    disabled
                                    className="bg-gray-50 cursor-not-allowed font-sans"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="baseline_year" className="text-gray-600 font-sans font-semibold">Baseline Year</Label>
                                <Input
                                    id="baseline_year"
                                    type="text"
                                    value={data.baseline_year}
                                    disabled
                                    className="bg-gray-50 cursor-not-allowed font-sans"
                                />
                            </div>
                        </div>

                        {/* Target, Target Year & Data Source */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="target" className="text-gray-600 font-sans font-semibold">Target</Label>
                                <Input
                                    id="target"
                                    type="text"
                                    value={data.target}
                                    disabled
                                    className="bg-gray-50 cursor-not-allowed font-sans"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="target_year" className="text-gray-600 font-sans font-semibold">Target Year</Label>
                                <Input
                                    id="target_year"
                                    type="text"
                                    value={data.target_year}
                                    disabled
                                    className="bg-gray-50 cursor-not-allowed font-sans"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="data_source" className="text-gray-600 font-sans font-semibold">Data Source</Label>
                                <Input
                                    id="data_source"
                                    type="text"
                                    value={data.data_source}
                                    disabled
                                    className="bg-gray-50 cursor-not-allowed font-sans"
                                />
                            </div>
                        </div>

                        {/* Editable Achievement Section */}
                        <h3 className="text-lg font-semibold mt-4 text-blue-700 font-sans border-b pb-2">Achievement Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="achieved_value" className="font-sans font-semibold text-gray-800">Achieved Value <span className="text-red-500">*</span></Label>
                                <Input
                                    id="achieved_value"
                                    type="text"
                                    required
                                    value={data.achieved_value}
                                    onChange={(e) => setData('achieved_value', e.target.value)}
                                    placeholder="Enter Achieved Value"
                                    disabled={processing}
                                    className="font-sans"
                                />
                                <InputError message={errors.achieved_value} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="achieved_status" className="font-sans font-semibold text-gray-800">Achievement Status <span className="text-red-500">*</span></Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" disabled={processing} className="flex items-center gap-2 justify-between w-full font-sans">
                                            {['Select Achievement Status', 'Achieved', 'On Track', 'At Risk'][Number(data.achieved_status)] || 'Select Achievement Status'}
                                            <ChevronDown className="h-4 w-4 text-gray-500" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-56 font-sans">
                                        <DropdownMenuItem onSelect={() => setData('achieved_status', '1')}>Achieved</DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => setData('achieved_status', '2')}>On Track</DropdownMenuItem>
                                        <DropdownMenuItem onSelect={() => setData('achieved_status', '3')}>At Risk</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <InputError message={errors.achieved_status} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="update_remarks" className="font-sans font-semibold text-gray-800">Remarks <span className="text-red-500">*</span></Label>
                                <Input
                                    id="update_remarks"
                                    type="text"
                                    required
                                    value={data.update_remarks}
                                    onChange={(e) => setData('update_remarks', e.target.value)}
                                    placeholder="Enter Remarks"
                                    disabled={processing}
                                    className="font-sans"
                                />
                                <InputError message={errors.update_remarks} />
                            </div>
                        </div>

                        {/* Submit & Cancel Buttons */}
                        <div className="flex gap-4 mt-6">
                            <Button type="submit" className="w-1/2 bg-blue-600 hover:bg-blue-700 text-white font-sans font-medium h-11" disabled={processing}>
                                {processing ? 'Updating...' : 'Update Achievement'}
                            </Button>
                            <Link
                                href={route('create-strategy-plan', { tab: 'kpi' })}
                                className="inline-flex items-center justify-center rounded-md text-sm font-sans font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-11 w-1/2 transition-colors duration-200"
                            >
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
  }

  return (
    <AppLayout>
      <Head title="KPI List" />

      <div className="p-6 space-y-6">
        {/* Plan Selector */}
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
        {/* <div className="bg-white p-4 rounded-lg shadow-sm border">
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
        </div> */}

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

        {/* ====== LOWER DETAILED VIEW ====== */}
        <div className="bg-white rounded-lg shadow border">
          <div className="flex border-b">
            {(["objective", "keyResult", "kpi"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => handleTabClick(tab)}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors duration-200 cursor-pointer 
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
                  <Link href={route('objectives.create', { plan_id: selectedPlanId })}>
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
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedObjectiveId(obj.id);
                                handleTabClick("keyResult");
                              }}
                              className="text-left hover:underline focus:outline-none cursor-pointer transition-colors duration-200"
                            >
                              {truncateByWords(obj.objective, 5)}
                            </button>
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
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <span className="sr-only">Open menu</span>
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                  onClick={() => {
                                    setSelectedObjectiveId(obj.id);
                                    handleTabClick("keyResult");
                                  }}
                                >
                                  View Key Results
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <div className="flex flex-col gap-1 p-1">
                                  <Link href={route('objectives.edit', obj.id)}>
                                    <Button variant="ghost" className="w-full justify-start text-xs h-8">
                                      <Pencil className="mr-2 h-3 w-3" /> Edit
                                    </Button>
                                  </Link>
                                  <Button
                                    variant="ghost"
                                    className="w-full justify-start text-xs h-8 text-red-600 hover:text-red-700"
                                    onClick={() => handleDelete(obj.id)}
                                  >
                                    <Trash className="mr-2 h-3 w-3" /> Delete
                                  </Button>
                                </div>
                              </DropdownMenuContent>
                            </DropdownMenu>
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
                  <Link href={route('keyresults.create', { plan_id: selectedPlanId, objective_id: selectedObjectiveId })}>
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
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedObjectiveId(kr.objective_id || "");
                                  setSelectedKeyResultId(kr.id);
                                  handleTabClick("kpi");
                                }}
                                className="text-left hover:underline focus:outline-none cursor-pointer transition-colors duration-200"
                              >
                                {truncateByWords(kr.key_result, 5)}
                              </button>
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
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" className="h-8 w-8 p-0">
                                    <span className="sr-only">Open menu</span>
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem
                                    onClick={() => {
                                      setSelectedKeyResultId(kr.id);
                                      setSelectedObjectiveId(kr.objective_id || ""); // Ensure objective is set
                                      handleTabClick("kpi");
                                    }}
                                  >
                                    View KPIs
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <div className="flex flex-col gap-1 p-1">
                                    <Link href={route('keyresults.edit', kr.id)}>
                                      <Button variant="ghost" className="w-full justify-start text-xs h-8">
                                        <Pencil className="mr-2 h-3 w-3" /> Edit
                                      </Button>
                                    </Link>
                                    <Button
                                      variant="ghost"
                                      className="w-full justify-start text-xs h-8 text-red-600 hover:text-red-700"
                                      onClick={() => handleDelete(kr.id)}
                                    >
                                      <Trash className="mr-2 h-3 w-3" /> Delete
                                    </Button>
                                  </div>
                                </DropdownMenuContent>
                              </DropdownMenu>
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
                  <Link href={route('kpis.create', { plan_id: selectedPlanId, objective_id: selectedObjectiveId, key_result_id: selectedKeyResultId })}>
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
                              <Link
                                href={route('strategy-update.show', kpi.id)}
                                className="text-left hover:underline focus:outline-none cursor-pointer transition-colors duration-200"
                              >
                                {truncateByWords(kpi.kpi, 5)}
                              </Link>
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