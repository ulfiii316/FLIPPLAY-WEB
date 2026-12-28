<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContentRequest;
use App\Http\Resources\ContentResource;
use App\Models\Content;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;

class CreatorContentController extends Controller
{
    /** Daftar konten milik creator yang sedang login. */
    public function index(Request $request): AnonymousResourceCollection
    {
        return ContentResource::collection(
            $request->user()->contents()->with('user')->latest('id')->get()
        );
    }

    public function store(StoreContentRequest $request): JsonResponse
    {
        $data = $request->validated();
        $data['file_path'] = $request->file('file_path')->store('covers', 'public');

        $content = $request->user()->contents()->create($data);

        return (new ContentResource($content))
            ->additional(['message' => 'Konten berhasil ditambahkan.'])
            ->response()
            ->setStatusCode(201);
    }

    public function update(StoreContentRequest $request, Content $content): ContentResource
    {
        $data = $request->safe()->except('file_path');
        $oldFile = null;

        if ($request->hasFile('file_path')) {
            $oldFile = $content->file_path;
            $data['file_path'] = $request->file('file_path')->store('covers', 'public');
        }

        $content->update($data);

        // Gambar lama dihapus setelah data baru tersimpan
        if ($oldFile) {
            Storage::disk('public')->delete($oldFile);
        }

        return (new ContentResource($content))
            ->additional(['message' => 'Konten berhasil diperbarui.']);
    }

    public function destroy(Content $content): JsonResponse
    {
        Gate::authorize('manage', $content);

        $content->delete();

        if ($content->file_path) {
            Storage::disk('public')->delete($content->file_path);
        }

        return response()->json(['message' => 'Konten berhasil dihapus.']);
    }
}
