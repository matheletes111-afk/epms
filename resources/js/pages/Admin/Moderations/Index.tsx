import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useEffect, useState } from 'react';

const breadcrumbs = [
  {
    title: 'Moderations',
    href: '/moderations',
  },
];

export default function ModerationsIndex({ moderations, fiscalYears, selectedFiscalYear }) {
  const [aptScore, setAptScore] = useState(null);


  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this moderation record?")) {
      router.delete(route('moderations.destroy', id));
    }
  };

  const handleFiscalYearChange = (value) => {
    router.get(route('moderations.index'), { fiscal_year_id: value }, {
      preserveState: true
    });
  };

  useEffect(() => {
    if (selectedFiscalYear) {
      console.log(989898);
      
      console.log(selectedFiscalYear);
      
      const scoreData = localStorage.getItem(`apt_score_${selectedFiscalYear}`);
      console.log(scoreData);
      
      if (scoreData) {
        const parsedScore = JSON.parse(scoreData);
        setAptScore(parsedScore);
      } else {
        setAptScore(null); // Clear if not found
      }
    }
  }, [selectedFiscalYear]);


  const getEmployeeDistribution = (total, score) => {
    if (score >= 95 && score <= 100) {
      return {
        outstanding: Math.round(total * 0.07),
        veryGood: Math.round(total * 0.15),
        good: Math.round(total * 0.75),
        needImprovement: Math.round(total * 0.03),
      };
    } else if (score >= 80 && score <= 94.99) {
      return {
        outstanding: Math.round(total * 0.04),
        veryGood: Math.round(total * 0.13),
        good: Math.round(total * 0.80),
        needImprovement: Math.round(total * 0.03),
      };
    } else if (score >= 65 && score <= 79.99) {
      return {
        outstanding: Math.round(total * 0.01),
        veryGood: Math.round(total * 0.11),
        good: Math.round(total * 0.85),
        needImprovement: Math.round(total * 0.03),
      };
    } else {
      return {
        outstanding: 0,
        veryGood: Math.round(total * 0.09),
        good: Math.round(total * 0.88),
        needImprovement: Math.round(total * 0.03),
      };
    }
  };


  return (
    <AppLayout>
      <Head title="Moderations" />

      <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Moderations</h1>
          {/* <Link href={route('moderations.create')}>
            <Button>Create New</Button>
          </Link> */}
        </div>

        <div className="flex items-center gap-4">
          <Select
            value={selectedFiscalYear?.toString()}
            onValueChange={handleFiscalYearChange}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Financial Year" />
            </SelectTrigger>
            <SelectContent>
              {fiscalYears.map((year) => (
                <SelectItem key={year.fiscal_year_id} value={year.fiscal_year_id.toString()}>
                  {year.fiscal_year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto bg-white shadow rounded">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium">Department</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Division</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Performance Score</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Total Employees</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Outstanding Employees</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Very Good Employees</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Good Employees</th>
                <th className="px-4 py-2 text-left text-sm font-medium">Need Improvement Employees</th>
              </tr>
            </thead>
            <tbody>
              {moderations.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center text-gray-500 px-4 py-6">
                    No records found.
                  </td>
                </tr>
              ) : (
                moderations.map(record => {
                  const total = record.total_count || 0;
                  const dist = aptScore ? getEmployeeDistribution(total, aptScore.value) : {
                    outstanding: 'N/A',
                    veryGood: 'N/A',
                    good: 'N/A',
                    needImprovement: 'N/A'
                  };

                  return (
                    <tr key={record.id} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-2">{record.department?.department_name || 'N/A'}</td>
                      <td className="px-4 py-2">{record.division?.division_name || 'N/A'}</td>
                      <td className="px-4 py-2">{aptScore?.value ?? 'N/A'}</td>
                      <td className="px-4 py-2">{record.total_count}</td>
                      <td className="px-4 py-2">{dist.outstanding}</td>
                      <td className="px-4 py-2">{dist.veryGood}</td>
                      <td className="px-4 py-2">{dist.good}</td>
                      <td className="px-4 py-2">{dist.needImprovement}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}