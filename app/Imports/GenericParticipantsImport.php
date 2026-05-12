<?php

namespace App\Imports;

use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;

class GenericParticipantsImport implements ToCollection
{
    protected $model;
    protected $cso_participants_id;

    public function __construct(string $model, $cso_participants_id)
    {
        $this->model = $model;
        $this->cso_participants_id = $cso_participants_id;
    }

 public function collection(Collection $rows)
    {
       
        foreach ($rows->skip(1) as $row) {
            

            $this->model::create([
                'eid' => $row[0],
                'cid' => $row[1],
                'name' => $row[2],
                'gender' => $row[3],
                'email' => $row[4],
                'phone' => $row[5],
                'cso_particpants_id' => $this->cso_participants_id
            ]);
        }
    }

}
