<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Strategy Plan PDF</title>
    <style>
        body { font-family: DejaVu Sans; font-size: 12px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #aaa; padding: 8px; text-align: left; vertical-align: top; }
        th { background-color: #f2f2f2; }
    </style>
</head>
<body>
    <h2 style="text-align:center;">Strategy Plan Report</h2>

    <table>
        <thead>
            <tr>
                <th>Objective</th>
                <th>Key Result</th>
                <th>KPI</th>
                <th>Departments</th>
                <th>Baseline</th>
                <th>Target</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($plans as $plan)
                @foreach ($plan->objectives as $objective)
                    @foreach ($objective->keyResults as $kr)
                        @php
                            $deptIds = json_decode($kr->responsible_department, true) ?? [];
                            if ($selectedDepartmentId && !in_array($selectedDepartmentId, $deptIds)) continue;
                            $deptNames = collect($deptIds)->map(fn($id) => $departments[$id]->department_name ?? "Unknown($id)")->implode(', ');
                        @endphp
                        @foreach ($kr->kpis as $kpi)
                            <tr>
                                <td>{{ $objective->objective }}</td>
                                <td>{{ $kr->key_result }}</td>
                                <td>{{ $kpi->kpi }}</td>
                                <td>{{ $deptNames ?? 'N/A' }}</td>
                                <td>{{ $kpi->baseline ?? 'N/A' }}</td>
                                <td>{{ $kpi->target ?? 'N/A' }}</td>
                            </tr>
                        @endforeach
                    @endforeach
                @endforeach
            @endforeach
        </tbody>
    </table>
</body>
</html>
