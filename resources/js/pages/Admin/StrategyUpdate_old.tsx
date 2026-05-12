import { useState } from 'react';
import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { Pencil, Plus, Trash } from "lucide-react";

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Update Achievement', href: '/settings/appearance' },
];

export default function StrategyUpdate({ fiveYearPlans }) {
  const [selectedPlanId, setSelectedPlanId] = useState(
    fiveYearPlans.length > 0 ? fiveYearPlans[0].five_year_plan_id : ""
  );
  const [selectedTab, setSelectedTab] = useState<"objective" | "keyResult" | "kpi">("objective");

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
                {selectedPlan && selectedPlan.objectives.length > 0 ? (
                  selectedPlan.objectives.map((objective: any) => (
                    <React.Fragment key={objective.id}>
                      {objective.key_results.flatMap((kr: any) =>
                        kr.kpis?.map((kpi: any, kpiIndex: number) => {
                          const achievedStatus = kpi.strategy_update?.[0]?.achieved_status || 0;
                          return (
                            <TableRow
                              key={`${objective.id}-${kr.id}-${kpi.id}-${kpiIndex}`}
                              className={`${statusClasses[achievedStatus] || ''}`}
                            >
                              <TableCell className="whitespace-pre-wrap break-words">{objective.objective}</TableCell>
                              <TableCell className="whitespace-pre-wrap break-words">{kr.key_result}</TableCell>
                              <TableCell className="whitespace-pre-wrap break-words">{kpi.kpi}</TableCell>
                              <TableCell className="whitespace-pre-wrap break-words">{kpi.baseline} | {kpi.target}</TableCell>
                              <TableCell className="whitespace-pre-wrap break-words">
                                {kpi.strategy_update?.length > 0
                                  ? `${kpi.strategy_update[0].achieved_value} (${statusLabel(achievedStatus)})`
                                  : "N/A"}
                              </TableCell>
                              <TableCell className="whitespace-pre-wrap break-words">
                                {kpi.strategy_update?.length > 0
                                  ? kpi.strategy_update[0].update_remarks
                                  : "No Achievement"}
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
        </div>      {/* ====== LOWER DETAILED VIEW ====== */}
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
                      {selectedPlan?.objectives?.flatMap((obj: any) =>
                        (obj.key_results || []).flatMap((kr: any) =>
                          (kr.kpis || []).map((kpi: any) => (
                            <TableRow key={kpi.id}>
                              <TableCell className="whitespace-pre-wrap break-words">{obj.objective}</TableCell>
                              <TableCell className="whitespace-pre-wrap break-words">{obj.objective_desc || "No description"}</TableCell>
                              <TableCell>
                                <div className="flex flex-wrap gap-2">
                                  <Link href={route('objectives.edit', obj.id)}>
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
                        )
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}

            {/* ---- Key Result Tab ---- */}
            {selectedTab === "keyResult" && (
              <div>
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
                        <TableHead>Objective Title</TableHead>
                        <TableHead>Key Result Title</TableHead>
                        <TableHead>Key Result Description</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedPlan?.objectives?.flatMap((obj: any) =>
                        (obj.key_results || []).flatMap((kr: any) =>
                          (kr.kpis || []).map((kpi: any) => (
                            <TableRow key={kpi.id}>
                              <TableCell className="whitespace-pre-wrap break-words">{obj.objective}</TableCell>
                              <TableCell className="whitespace-pre-wrap break-words">{kr.key_result}</TableCell>
                              <TableCell className="whitespace-pre-wrap break-words">{kr.key_result_desc || "No description"}</TableCell>
                              <TableCell>
                                <div className="flex flex-wrap gap-2">
                                  <Link href={route('keyresults.edit', kr.id)}>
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
                        )
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}

            {/* ---- KPI Tab ---- */}
            {selectedTab === "kpi" && (
              <div>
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
                        <TableHead>Five Year Plan</TableHead>
                        <TableHead>Objective</TableHead>
                        <TableHead>Key Result</TableHead>
                        <TableHead>KPI</TableHead>
                        <TableHead>KPI Description</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedPlan?.objectives?.flatMap((obj: any) =>
                        (obj.key_results || []).flatMap((kr: any) =>
                          (kr.kpis || []).map((kpi: any) => (
                            <TableRow key={kpi.id}>
                              <TableCell className="whitespace-pre-wrap break-words">{selectedPlan.five_year_plan_name}</TableCell>
                              <TableCell className="whitespace-pre-wrap break-words">{obj.objective}</TableCell>
                              <TableCell className="whitespace-pre-wrap break-words">{kr.key_result}</TableCell>
                              <TableCell className="whitespace-pre-wrap break-words">{kpi.kpi}</TableCell>
                              <TableCell className="whitespace-pre-wrap break-words">{kpi.kpi_desc || "No description"}</TableCell>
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
                        )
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
