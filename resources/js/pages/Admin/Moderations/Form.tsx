import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import InputError from '@/components/input-error';
import axios from 'axios';
import { useState, useEffect } from 'react';

const breadcrumbs = [
  {
    title: 'Moderations',
    href: '/moderations',
  },
  {
    title: 'Form',
    href: '#',
  },
];

export default function ModerationsForm({ authUserId, moderation, departments: initialDepartments }) {
  const [departments, setDepartments] = useState(initialDepartments || []);
  const [divisions, setDivisions] = useState([]);
  const [isLoading, setIsLoading] = useState({
    divisions: false,
    employees: false
  });

  const { data, setData, post, put, processing, errors } = useForm({
    department_id: moderation?.department_id || '',
    division_id: moderation?.division_id || '',
    performance_score: moderation?.performance_score || '',
    total_employees: moderation?.total_employees || '',
    no_of_outstanding_employees: moderation?.no_of_outstanding_employees || '',
    no_of_very_good_employees: moderation?.no_of_very_good_employees || '',
    no_of_good_employees: moderation?.no_of_good_employees || '',
    no_need_improvement_employees: moderation?.no_need_improvement_employees || '',
    created_by: authUserId
  });

  useEffect(() => {
    if (data.department_id) {
      fetchDivisions(data.department_id);

      // Reset division and employee count when department changes
      if (data.department_id !== moderation?.department_id) {
        setData('division_id', '');
        setData('total_employees', '');
      }

    } else {
      setDivisions([]);
    }
  }, [data.department_id]);

  // Fetch total employees when both department and division are selected
  useEffect(() => {
    if (data.department_id && data.division_id) {
      fetchTotalEmployees(data.department_id, data.division_id);
    } else {
      // Reset employee count if either department or division is unselected
      if (data.total_employees && !moderation?.id) {
        setData('total_employees', '');
      }
    }
  }, [data.department_id, data.division_id]);

  const fetchTotalEmployees = async (departmentId, divisionId) => {
    setIsLoading(prev => ({ ...prev, employees: true }));
    try {
      const response = await axios.get(route('getemployee.depart.division', {
        department_id: departmentId,
        division_id: divisionId
      }));

      if (response.data.status === 'success' && response.data.total_employees) {
        setData('total_employees', response.data.total_employees.total_count || '');
      }
    } catch (error) {
      console.error('Error fetching total employees:', error);
    } finally {
      setIsLoading(prev => ({ ...prev, employees: false }));
    }
  };

  const handleDepartmentChange = async (e) => {
    const departmentId = e.target.value;
    setData('department_id', departmentId);
    setData('division_id', '');
  };

  const handleDivisionChange = (e) => {
    setData('division_id', e.target.value);
  };

  const fetchDivisions = async (departmentId) => {
    setIsLoading(prev => ({ ...prev, divisions: true }));
    try {
      const response = await axios.get(route('divisions.by-department', { departmentId }));
      setDivisions(response.data.data || []);
    } catch (error) {
      console.error('Error fetching divisions:', error);
      setDivisions([]);
    } finally {
      setIsLoading(prev => ({ ...prev, divisions: false }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (moderation?.id) {
      put(route('moderations.update', moderation.id));
    } else {
      post(route('moderations.store'));
    }
  };

  return (
    <AppLayout>
      <Head title={moderation ? "Edit Moderation" : "Create Moderation"} />
      <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
        <div className="flex justify-end">
          <Link href={route('moderations.index')} className='text-indigo-500 underline'>
            Back to Moderations
          </Link>
        </div>
        <div className="border-sidebar-border/70 dark:border-sidebar-border relative min-h-[100vh] flex-2 overflow-hidden rounded-xl border md:min-h-min">
          <form className="flex flex-col gap-6 p-4" onSubmit={handleSubmit}>
            <div className="grid gap-6">
              {/* Department and Division Dropdowns */}
              <div className="mb-4">
                <h2 className="font-medium mb-2">Select Department and Division</h2>
                <div className="flex items-center gap-4">
                  {/* Department Dropdown */}
                  <div className="grid gap-2">
                    <Label className="font-medium">Department:</Label>
                    <select
                      className="border px-3 py-2 rounded-md w-[300px]"
                      value={data.department_id}
                      onChange={handleDepartmentChange}
                    >
                      <option value="">Select a department</option>
                      {departments.map((dept) => (
                        <option key={dept.department_id} value={dept.department_id}>
                          {dept.department_name}
                        </option>
                      ))}
                    </select>
                    <InputError message={errors.department_id} />
                  </div>

                  {/* Division Dropdown */}
                  {data.department_id && (
                    <div className="grid gap-2">
                      <Label className="font-medium">Division:</Label>
                      <select
                        className="border px-3 py-2 rounded-md w-[300px]"
                        value={data.division_id}
                        onChange={handleDivisionChange}
                        disabled={isLoading.divisions}
                      >
                        <option value="">Select a division</option>
                        {divisions.map((div) => (
                          <option key={div.division_id} value={div.division_id}>
                            {div.division_name}
                          </option>
                        ))}
                      </select>
                      <InputError message={errors.division_id} />
                    </div>
                  )}
                </div>
              </div>

              {/* Performance Score */}
              <div className="grid gap-2">
                <Label htmlFor="performance_score">Performance Score</Label>
                <Input
                  id="performance_score"
                  type="number"
                  value={data.performance_score}
                  onChange={(e) => setData('performance_score', e.target.value)}
                />
                <InputError message={errors.performance_score} />
              </div>

              {/* Total Employees */}
              <div className="grid gap-2">
                <Label htmlFor="total_employees">Total Employees</Label>
                <Input
                  id="total_employees"
                  type="number"
                  value={data.total_employees}
                  onChange={(e) => setData('total_employees', e.target.value)}
                  disabled={isLoading.employees}
                />
                <InputError message={errors.total_employees} />
              </div>

              {/* Outstanding Employees */}
              <div className="grid gap-2">
                <Label htmlFor="no_of_outstanding_employees">Outstanding Employees</Label>
                <Input
                  id="no_of_outstanding_employees"
                  type="number"
                  value={data.no_of_outstanding_employees}
                  onChange={(e) => setData('no_of_outstanding_employees', e.target.value)}
                />
                <InputError message={errors.no_of_outstanding_employees} />
              </div>

              {/* Very Good Employees */}
              <div className="grid gap-2">
                <Label htmlFor="no_of_very_good_employees">Very Good Employees</Label>
                <Input
                  id="no_of_very_good_employees"
                  type="number"
                  value={data.no_of_very_good_employees}
                  onChange={(e) => setData('no_of_very_good_employees', e.target.value)}
                />
                <InputError message={errors.no_of_very_good_employees} />
              </div>

              {/* Good Employees */}
              <div className="grid gap-2">
                <Label htmlFor="no_of_good_employees">Good Employees</Label>
                <Input
                  id="no_of_good_employees"
                  type="number"
                  value={data.no_of_good_employees}
                  onChange={(e) => setData('no_of_good_employees', e.target.value)}
                />
                <InputError message={errors.no_of_good_employees} />
              </div>

              {/* Need Improvement Employees */}
              <div className="grid gap-2">
                <Label htmlFor="no_need_improvement_employees">Need Improvement Employees</Label>
                <Input
                  id="no_need_improvement_employees"
                  type="number"
                  value={data.no_need_improvement_employees}
                  onChange={(e) => setData('no_need_improvement_employees', e.target.value)}
                />
                <InputError message={errors.no_need_improvement_employees} />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button type="submit" disabled={processing}>
                {processing ? 'Processing...' : (moderation ? 'Update' : 'Create')}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}