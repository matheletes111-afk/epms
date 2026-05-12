<!DOCTYPE html>
<html>
<head>
    <title>Performance Plan Report</title>
    <style>
        table {
            width: 100%;
            border-collapse: collapse;
            font-size: 12px;
        }
        th, td {
            border: 1px solid #333;
            padding: 6px;
        }
        th {
            background: #eee;
        }
    </style>
</head>
<body>
    <h2>Performance Plan Report</h2>
    <table>
        <thead>
            <tr>
                <th>Objective</th>
                <th>Key Result</th>
                <th>KPI</th>
                <th>Baseline</th>
                <th>Target</th>
                <th>Outstanding</th>
                <th>Very Good</th>
                <th>Good</th>
                <th>Fair</th>
                <th>Current Budget</th>
                <th>Capital Budget</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($reportData as $row)
                <tr>
                    <td>{{ $row['objective'] }}</td>
                    <td>{{ $row['key_result'] }}</td>
                    <td>{{ $row['kpi'] }}</td>
                    <td>{{ $row['baseline'] }}</td>
                    <td>{{ $row['target'] }}</td>
                    <td>{{ $row['outstanding'] }}</td>
                    <td>{{ $row['very_good'] }}</td>
                    <td>{{ $row['good'] }}</td>
                    <td>{{ $row['fair'] }}</td>
                    <td>{{ $row['current_budget'] }}</td>
                    <td>{{ $row['capital_budget'] }}</td>
                    <td>{{ $row['status'] }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>
