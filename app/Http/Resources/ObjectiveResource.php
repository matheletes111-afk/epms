<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ObjectiveResource extends JsonResource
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
            'objective'=> $this->objective,
            'objective_desc'=> $this->objective_desc,
        ];
    }
}
