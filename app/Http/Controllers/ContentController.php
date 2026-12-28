<?php

namespace App\Http\Controllers;

use App\Http\Resources\ContentResource;
use App\Models\Content;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ContentController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        return ContentResource::collection(
            Content::with('user')->latest('id')->paginate(8)
        );
    }

    public function show(Content $content): ContentResource
    {
        return new ContentResource($content);
    }
}
