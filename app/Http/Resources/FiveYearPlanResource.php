<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class FiveYearPlanResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->five_year_plan_id,
            'five_year_plan_name' => $this->five_year_plan_name,
            'start_date' => $this->start_date,
            'end_date' => $this->end_date,
        ];
    }
}
