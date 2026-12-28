<?php

namespace App\Http\Requests;

use App\Models\Content;
use Illuminate\Auth\Access\Response;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;

class StoreContentRequest extends FormRequest
{
    /** Saat update, pastikan konten memang milik creator yang sedang login. */
    public function authorize(): bool|Response
    {
        $content = $this->route('content');

        return $content ? Gate::inspect('manage', $content) : true;
    }

    public function rules(): array
    {
        // POST: semua wajib. PATCH: hanya field yang dikirim yang diperiksa,
        // dan gambar boleh dikosongkan (gambar lama dipertahankan).
        $isCreate = $this->isMethod('post');
        $required = $isCreate ? ['required'] : ['sometimes', 'required'];

        return [
            'title' => [...$required, 'string', 'max:150'],
            'category' => [...$required, Rule::in(Content::CATEGORIES)],
            'description' => [...$required, 'string', 'min:10', 'max:1000'],
            'file_path' => [$isCreate ? 'required' : 'nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Judul wajib diisi.',
            'title.max' => 'Judul maksimal 150 karakter.',
            'category.required' => 'Kategori wajib dipilih.',
            'category.in' => 'Kategori tidak tersedia.',
            'description.required' => 'Deskripsi wajib diisi.',
            'description.min' => 'Deskripsi minimal 10 karakter.',
            'description.max' => 'Deskripsi maksimal 1000 karakter.',
            'file_path.required' => 'Gambar cover wajib diunggah.',
            'file_path.image' => 'File harus berupa gambar.',
            'file_path.mimes' => 'Format gambar harus JPG, PNG, atau WebP.',
            'file_path.max' => 'Ukuran gambar maksimal 2 MB.',
            'file_path.uploaded' => 'Gambar gagal diunggah. Ukuran maksimal 2 MB.',
        ];
    }
}
