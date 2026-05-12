<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JournalsPublished extends Model
{
    use HasFactory;

    protected $primaryKey = 'journals_publisheds_id';
    
    protected $fillable = [
        'year',
        'journal_name',
        'published_date',
        'published_by',
        'remarks',
        'created_by',
        'modified_by'
    ];

}
