import AppLayout from '@/layouts/app-layout';
import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Pencil, Trash, Plus, MoreVertical } from 'lucide-react';
import { router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Keyresults List',
    href: '/settings/appearance',
  },
];

interface Keyresult {
  id: number;
  five_year_plan: { five_year_plan_name: string };
  objective_id: { objective: string };
  key_result: string;
  key_result_desc: string;
}

interface KeyresultsProps {
  keyres: { data: Keyresult[] };
}

export default function Keyresults(props: KeyresultsProps) {

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this item?")) {
      router.delete(route('keyresults.destroy', id), {
        onSuccess: () => {
          console.log("Deleted Successfully");
        },
        onError: (errors: any) => {
          console.error("Delete Error:", errors);
        }
      });
    }
  };

  const truncateText = (text: string, maxWords: number) => {
    if (!text) return '';
    const words = text.split(' ');
    if (words.length <= maxWords) {
      return text;
    }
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
      <Head title="Keyresults List" />
      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Key Results</h1>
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
        <div className="overflow-x-auto bg-white shadow rounded">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium w-[100px]">ID</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Five Year Plan</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Objective</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Key Result</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Key Result Description</th>
                <th className="px-4 py-2 text-right text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {props.keyres.data.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center text-gray-500 px-4 py-6">
                    No key results found.
                  </td>
                </tr>
              ) : (
                props.keyres.data.map((kr: Keyresult) => (
                  <tr key={kr.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2 font-medium">{kr.id}</td>
                    <td className="px-4 py-2">{kr.five_year_plan.five_year_plan_name}</td>
                    <td className="px-4 py-2">{truncateText(kr.objective_id.objective, 5)}</td>
                    <td className="px-4 py-2">{truncateText(kr.key_result, 5)}</td>
                    <td className="px-4 py-2">{truncateText(kr.key_result_desc, 5)}</td>
                    <td className="px-4 py-2 flex justify-end space-x-3">
                      <Link href={route('keyresults.edit', kr.id)}>
                        <button
                          aria-label="Edit"
                          className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                          type="button"
                        >
                          <Pencil className="w-4 h-4 text-gray-500" />
                        </button>
                      </Link>
                      <button
                        aria-label="Delete"
                        onClick={() => handleDelete(kr.id)}
                        className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                        type="button"
                      >
                        <Trash className="w-4 h-4 text-gray-500" />
                      </button>

                      {/* 3-dot menu */}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button
                            aria-label="More options"
                            className="inline-flex items-center justify-center rounded p-1 hover:bg-gray-100 transition"
                            type="button"
                          >
                            <MoreVertical className="w-4 h-4 text-gray-500" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => {
                              router.visit(route('kpis.index'));
                            }}
                          >
                            KPIs
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
