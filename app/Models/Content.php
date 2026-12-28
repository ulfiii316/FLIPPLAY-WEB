<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Content extends Model
{
    public const CATEGORIES = ['Film', 'Serial', 'Musik', 'Podcast', 'Game'];

    protected $fillable = ['title', 'category', 'description', 'file_path'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
