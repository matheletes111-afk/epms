<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class KeyresultResource extends JsonResource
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
            'objective_id'=> ObjectiveResource::make($this->whenLoaded('objective')),
            'key_result'=> $this->key_result,
            'key_result_desc'=> $this->key_result_desc,
            'responsible_department'=> $this->responsible_department,

        ];
    }
}
