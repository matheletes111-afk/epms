<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class KpiResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'    => $this->id,
            'five_year_plan'=> FiveYearPlanResource::make($this->whenLoaded('fiveyearplan')),
            'kpi'=> $this->kpi,
            'kpi_desc'=> $this->kpi_desc,
            'weightage'=> $this->weightage,
            'baseline'=> $this->baseline,
            'baseline_year'=> $this->baseline_year,
            'target'=> $this->target,
            'target_year'=> $this->target_year,
            'data_source'=> $this->data_source,
            'objective_id'=> ObjectiveResource::make($this->whenLoaded('objective')),
            'keyresult_id'=> KeyresultResource::make($this->whenLoaded('keyresult')),

        ];
    }
}
