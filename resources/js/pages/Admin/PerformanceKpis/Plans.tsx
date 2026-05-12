import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Performance Management',
        href: '/performance-management',
    },
];

export default function PerformanceManagementUI() {
  return (
    <AppLayout>
      <Head title="Performance Management" />
      <div className="p-6 space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Performance Management</h1>
          <Link href="/performance-management" className="text-indigo-600 underline">Back to List</Link>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Five Year Plan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Five Year Plan</Label>
                <div className="flex items-center justify-between p-2 border rounded-md">
                  <span>1280 Five Year Plan</span>
                  <ChevronDown className="h-4 w-4" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Financial Year</Label>
                <Input value="2023 - 2024" disabled />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Department / Departmental Division</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Department</Label>
                <Input value="Department of Investigation" />
              </div>
              <div className="space-y-2">
                <Label>Division</Label>
                <Input placeholder="Enter Division" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Objectives</h2>
            <div className="mb-8 space-y-4">
              <div className="space-y-2">
                <Label>Objective 1</Label>
                <Input value="Test Objective" />
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Key Results</TableHead>
                    <TableHead>Key Performance Indicators (KPIs)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      <Input value="Test Key Result" />
                    </TableCell>
                    <TableCell className="space-y-2">
                      <Input value="Test KPI One" />
                      <Input value="Test KPI Two" />
                      <Input value="Test KPI Three" />
                      <Input value="Test KPI Four" />
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Performance Standard</h2>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Baseline</TableHead>
                  <TableHead>Target</TableHead>
                  <TableHead>Outstanding</TableHead>
                  <TableHead>Very Good</TableHead>
                  <TableHead>Good</TableHead>
                  <TableHead>Fair</TableHead>
                  <TableHead>Current</TableHead>
                  <TableHead>Review Status</TableHead>
                  <TableHead>Remarks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell><Input value="4" /></TableCell>
                  <TableCell><Input value="5" /></TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell>
                    <div className="flex items-center justify-between p-2 border rounded-md">
                      <span>Approved</span>
                      <ChevronDown className="h-4 w-4" />
                    </div>
                  </TableCell>
                  <TableCell><Input value="Approved" /></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
          <div className="flex justify-end">
            <Button>Save Performance Plan</Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}