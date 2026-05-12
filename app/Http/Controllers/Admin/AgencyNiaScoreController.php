<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AgencyNiaScore;
use App\Models\MstFinancialYear;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AgencyNiaScoreController extends Controller
{
    public function index()
    {
        $scores = AgencyNiaScore::with('fiscalYear')->get();

        return Inertia::render('Admin/AgencyNiaScore/Index', [
            'scores' => $scores,
        ]);
    }

    public function create()
    {
        $fiscalYears = MstFinancialYear::all();

        return Inertia::render('Admin/AgencyNiaScore/Form', [
            'fiscalYears' => $fiscalYears,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'fiscal_year_id' => 'required|string|exists:mst_fiscal_year,fiscal_year_id',
            'agency_name' => 'required|string|max:255',
            'nia_score' => 'required|numeric|min:0|max:100',
            'level' => 'required|string|in:good,very_good',
        ]);

        AgencyNiaScore::create($validated);

        return redirect()->route('agency-nia-scores.index')
                         ->with('success', 'Agency NIA score created successfully.');
    }

    public function edit(AgencyNiaScore $agencyNiaScore)
    {
        $fiscalYears = MstFinancialYear::all();

        return Inertia::render('Admin/AgencyNiaScore/Form', [
            'score' => $agencyNiaScore,
            'fiscalYears' => $fiscalYears,
        ]);
    }

    public function update(Request $request, AgencyNiaScore $agencyNiaScore)
    {
        $validated = $request->validate([
            'fiscal_year_id' => 'required|string|exists:mst_fiscal_year,fiscal_year_id',
            'agency_name' => 'required|string|max:255',
            'nia_score' => 'required|numeric|min:0|max:100',
            'level' => 'required|string|in:good,very_good',
        ]);

        $agencyNiaScore->update($validated);

        return redirect()->route('agency-nia-scores.index')
                         ->with('success', 'Agency NIA score updated successfully.');
    }

    public function destroy(AgencyNiaScore $agencyNiaScore)
    {
        $agencyNiaScore->delete();

        return redirect()->route('agency-nia-scores.index')
                         ->with('success', 'Agency NIA score deleted successfully.');
    }
}