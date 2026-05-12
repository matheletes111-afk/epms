<?php

namespace App\Imports;

use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;

class GenericParticipantsImport implements ToCollection
{
    protected $model;

    public function __construct(string $modelClass)
    {
        $this->model = $modelClass;
    }

    public function collection(Collection $rows)
    {
        // Skip header row
        $rows->shift();

        foreach ($rows as $row) {
            $this->model::create([
                'eid' => $row[0],
                'cid' => $row[1],
                'name' => $row[2],
                'gender' => $row[3],
                'email' => $row[4],
                'phone' => $row[5],
            ]);
        }
    }
}
