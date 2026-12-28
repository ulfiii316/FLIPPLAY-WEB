<?php

namespace App\Policies;

use App\Models\Content;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class ContentPolicy
{
    /** Creator hanya boleh mengubah dan menghapus konten miliknya sendiri. */
    public function manage(User $user, Content $content): Response
    {
        return $user->id === $content->user_id
            ? Response::allow()
            : Response::deny('Akses ditolak. Konten ini milik creator lain.');
    }
}
