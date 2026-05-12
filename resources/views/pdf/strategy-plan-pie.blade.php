<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Strategy Plan Report with Pie</title>
    <style>
        table {
            border-collapse: collapse;
            width: 100%;
            font-size: 12px;
        }
        th, td {
            border: 1px solid #000;
            padding: 6px;
            text-align: left;
        }
        th {
            background-color: #f0f0f0;
        }
    </style>
</head>
<body>
    <h2>Strategy Plan Report</h2>
    @foreach ($fiveYearPlans as $plan)
        <h4>Plan: {{ $plan->five_year_plan_name }}</h4>
        <table>
            <thead>
                <tr>
                    <th>Objective</th>
                    <th>Key Result</th>
                    <th>KPI</th>
                    <th>Responsible Departments</th>
                    <th>Baseline</th>
                    <th>Target</th>
                    <th>Achievement</th>
                    <th>Remarks</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($plan->objectives as $objective)
                    @foreach ($objective->keyResults as $kr)
                        @php
                            $deptIds = json_decode($kr->responsible_department ?? '[]', true);
                            if ($selectedDepartmentId && !in_array($selectedDepartmentId, $deptIds)) continue;
                        @endphp
                        @foreach ($kr->kpis as $kpi)
                            <tr>
                                <td>{{ $objective->objective }}</td>
                                <td>{{ $kr->key_result }}</td>
                                <td>{{ $kpi->kpi }}</td>
                                <td>
                                    {{ implode(', ', $departments->whereIn('department_id', $deptIds)->pluck('department_name')->toArray()) }}
                                </td>
                                <td>{{ $kpi->baseline ?? 'N/A' }}</td>
                                <td>{{ $kpi->target ?? 'N/A' }}</td>
                                <td>{{ $kpi->strategyUpdate[0]->achieved_value ?? '' }}</td>
                                <td>{{ $kpi->strategyUpdate[0]->update_remarks ?? '' }}</td>
                            </tr>
                        @endforeach
                    @endforeach
                @endforeach
            </tbody>
        </table>
    @endforeach
</body>
</html>
