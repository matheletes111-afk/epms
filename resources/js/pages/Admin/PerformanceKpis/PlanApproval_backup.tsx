{/* Five-Year Plan and Financial Year Dropdowns */}
                <div className="mb-4">
                    <h2 className="font-medium mb-2">Select Five-Year Plan and Financial Year</h2>
                    <div className="flex items-center gap-4">
                        {/* Five-Year Plan Dropdown */}
                        <div className="flex items-center gap-2">
                            <Label className="font-medium">Five-Year Plan:</Label>
                            <select
                                className="border px-3 py-2 rounded-md w-[300px]"
                                value={selectedPlanId}
                                onChange={handlePlanChange}
                            >
                                <option value="">Select a plan</option>
                                {fiveYearPlans.map((plan) => (
                                    <option key={plan.five_year_plan_id} value={plan.five_year_plan_id}>
                                        {plan.five_year_plan_name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Financial Year Dropdown */}
                        <div className="flex items-center gap-2">
                            <Label className="font-medium">Financial Year:</Label>
                            <select
                                className="border px-3 py-2 rounded-md w-[300px]"
                                value={selectedFinancialYearId}
                                onChange={handleFinancialYearChange}
                                disabled={isLoading.financialYears || !selectedPlanId}
                            >
                                <option value="">Select a financial year</option>
                                {filteredFinancialYears.map((year) => (
                                    <option key={year.fiscal_year_id} value={year.fiscal_year_id}>
                                        {year.fiscal_year}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Department and Division Dropdowns */}
                <div className="mb-4">
                    <h2 className="font-medium mb-2">Select Department and Division</h2>
                    <div className="flex items-center gap-4">
                        {/* Department Dropdown */}
                        <div className="flex items-center gap-2">
                            <Label className="font-medium">Department:</Label>
                            <select
                                className="border px-3 py-2 rounded-md w-[300px]"
                                value={selectedDepartmentId}
                                onChange={handleDepartmentChange}
                            >
                                <option value="">Select a department</option>
                                {departments.map((dept) => (
                                    <option key={dept.department_id} value={dept.department_id}>
                                        {dept.department_name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Division Dropdown */}
                        {selectedDepartmentId && (
                            <div className="flex items-center gap-2">
                                <Label className="font-medium">Division:</Label>
                                <select
                                    className="border px-3 py-2 rounded-md w-[300px]"
                                    value={selectedDivisionId}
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
                            </div>
                        )}
                    </div>
                </div>