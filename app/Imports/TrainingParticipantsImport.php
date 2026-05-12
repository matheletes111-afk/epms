<?php

namespace App\Imports;

use App\Models\TrainingParticipant;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;

class TrainingParticipantsImport implements ToCollection
{
    protected $trainingId;

    public function __construct($trainingId)
    {
        $this->trainingId = $trainingId;
    }

    public function collection(Collection $rows)
    {
        \Log::info('Import started. Total rows: ' . $rows->count());

        foreach ($rows as $index => $row) {
            // Skip header row
            if ($index === 0) {
                \Log::info('Skipping header row.');
                continue;
            }

            // Skip empty rows
            if ($row->filter()->isEmpty()) {
                \Log::info("Row #$index is empty, skipping.");
                continue;
            }

            try {
                TrainingParticipant::create([
                    'training_of_trainers_id' => $this->trainingId,
                    'eid'            => trim($row[0] ?? ''),
                    'cid'            => trim($row[1] ?? ''),
                    'name'           => trim($row[2] ?? ''),
                    'gender'         => trim($row[3] ?? ''),
                    'position_level' => trim($row[4] ?? ''),
                    'position_title' => trim($row[5] ?? ''),
                    'email'          => trim($row[6] ?? ''),
                    'mobile'         => trim($row[7] ?? ''),
                ]);

                \Log::info("Row #$index inserted successfully.");
            } catch (\Exception $e) {
                \Log::error("Error inserting row #$index: " . $e->getMessage());
            }
        }

        \Log::info('Import finished for training ID: ' . $this->trainingId);
    }
}
