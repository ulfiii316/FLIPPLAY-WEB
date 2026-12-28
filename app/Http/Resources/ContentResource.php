<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ContentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'category' => $this->category,
            'description' => $this->description,
            // URL lengkap, sehingga frontend tidak perlu menyusun path sendiri
            'file_url' => $this->file_path ? asset('storage/'.$this->file_path) : null,
            'creator' => $this->user->name,
            'created_at' => $this->created_at->toIso8601String(),
        ];
    }
}
