import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import InputError from '@/components/input-error';
import axios from 'axios';
import { useState, useEffect, useMemo } from 'react';

const breadcrumbs = [
  {
    title: 'HR Strengths',
    href: '/hr-strengths',
  },
  {
    title: 'Form',
    href: '#',
  },
];

export default function HRStrengthsForm({ authUserId, hrStrength, departments: initialDepartments, fiscal_year }) {
  const [departments, setDepartments] = useState(initialDepartments || []);
  const [divisions, setDivisions] = useState([]);
  const [isLoading, setIsLoading] = useState({
    divisions: false
  });

  const { data, setData, post, put, processing, errors } = useForm({
    fiscal_year_id: hrStrength?.fiscal_year_id || '',
    department_id: hrStrength?.department_id || '',
    division_id: hrStrength?.division_id || '',
    female_count: hrStrength?.female_count || '',
    male_count: hrStrength?.male_count || '',
    total_count: hrStrength?.total_count || '',
    created_by: authUserId
  });

  const totalCount = useMemo(() => {
    const female = parseInt(data.female_count) || 0;
    const male = parseInt(data.male_count) || 0;
    return female + male;
  }, [data.female_count, data.male_count]);


  // Fetch divisions when department_id changes
  useEffect(() => {
    if (data.department_id) {
      fetchDivisions(data.department_id);
    } else {
      setDivisions([]);
    }
  }, [data.department_id]);

  useEffect(() => {
    setData('total_count', totalCount.toString());
  }, [totalCount]);

  const handleDepartmentChange = async (e) => {
    const departmentId = e.target.value;
    setData('department_id', departmentId);
    setData('division_id', ''); // Reset division selection

  };

  const handleDivisionChange = (e) => {
    setData('division_id', e.target.value);
  };

  const handleFiscalYearChange = (e) => {
    setData('fiscal_year_id', e.target.value);
  };

  const fetchDivisions = async (departmentId) => {
    setIsLoading(prev => ({ ...prev, divisions: true }));
    try {
      const response = await axios.get(route('divisions.by-department', { departmentId }));
      setDivisions(response.data.data || []);
    } catch (error) {
      setDivisions([]);
    } finally {
      setIsLoading(prev => ({ ...prev, divisions: false }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (hrStrength?.id) {
      put(route('hr-strengths.update', hrStrength.id));
    } else {
      post(route('hr-strengths.store'));
    }
  };

  return (
    <AppLayout>
      <Head title={hrStrength ? "Edit HR Strength" : "Create HR Strength"} />
      <div className="flex h-full flex-col gap-4 rounded-xl p-4">

        <div className="p-4 rounded-xl flex justify-center">
          <form className="flex flex-col gap-6 w-full max-w-md" onSubmit={handleSubmit}>
            <div className="grid gap-6">
              {/* Fiscal Year Dropdown */}
              <div className="grid gap-2">
                <Label htmlFor="fiscal_year_id">Financial Year</Label>
                <select
                  id="fiscal_year_id"
                  className="border px-3 py-2 rounded-md w-full"
                  value={data.fiscal_year_id}
                  onChange={handleFiscalYearChange}
                  disabled={processing}
                >
                  <option value="">Select Financial Year</option>
                  {fiscal_year.map((year) => (
                    <option key={year.fiscal_year_id} value={year.fiscal_year_id}>
                      {year.fiscal_year}
                    </option>
                  ))}
                </select>
                <InputError message={errors.fiscal_year_id} />
              </div>

              {/* Department and Division Dropdowns */}
              <div>
                <h2 className="font-medium mb-2">Select Department and Division</h2>
                <div className="flex items-center gap-4">
                  {/* Department Dropdown */}
                  <div className="grid gap-2">
                    <Label className="font-medium">Department:</Label>
                    <select
                      className="border px-3 py-2 rounded-md w-[300px]"
                      value={data.department_id}
                      onChange={handleDepartmentChange}
                      disabled={processing}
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
                        disabled={isLoading.divisions || processing}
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

              {/* Female Count */}
              <div className="grid gap-2">
                <Label htmlFor="female_count">Female Count</Label>
                <Input
                  id="female_count"
                  type="number"
                  value={data.female_count}
                  onChange={(e) => setData('female_count', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.female_count} />
              </div>

              {/* Male Count */}
              <div className="grid gap-2">
                <Label htmlFor="male_count">Male Count</Label>
                <Input
                  id="male_count"
                  type="number"
                  value={data.male_count}
                  onChange={(e) => setData('male_count', e.target.value)}
                  disabled={processing}
                />
                <InputError message={errors.male_count} />
              </div>

              {/* Total Count */}
              <div className="grid gap-2">
                <Label htmlFor="total_count">Total Count</Label>
                <Input
                  id="total_count"
                  type="number"
                  value={totalCount}
                  readOnly
                  className="bg-gray-100 cursor-not-allowed"
                />
                <InputError message={errors.total_count} />
              </div>
            </div>

            <div className="flex gap-4 mt-2">
              <div className="w-1/2">
                <Button
                  type="submit"
                  className="rounded-full text-xs py-1.5 h-8 w-full"
                  disabled={processing || !data.fiscal_year_id || !data.department_id || !data.female_count || !data.male_count}
                >
                  {processing
                    ? (hrStrength ? 'Updating...' : 'Creating...')
                    : (hrStrength ? 'Update' : 'Create')}
                </Button>
              </div>
              <div className="w-1/2">
                <Link href={route('hr-strengths.index')}>
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-full text-xs py-1.5 h-8 w-full"
                    disabled={processing}
                  >
                    Cancel
                  </Button>
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}