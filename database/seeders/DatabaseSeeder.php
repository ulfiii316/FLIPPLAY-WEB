<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->account('Dimas Pengguna', 'user@flipplay.test', 'user');
        $raka = $this->account('Raka Creator', 'creator@flipplay.test', 'creator');
        $sinta = $this->account('Sinta Creator', 'creator2@flipplay.test', 'creator');

        $this->content($sinta, 'Cerita Sebelum Tidur', 'Podcast', 'podcast-cerita.png',
            'Dongeng pendek yang dibacakan pelan, satu cerita untuk satu malam.');
        $this->content($sinta, 'Surat dari Dermaga', 'Film', 'film-dermaga.png',
            'Seorang penjaga mercusuar menerima surat yang dikirim tiga puluh tahun lalu.');
        $this->content($raka, 'Bising Kota', 'Musik', 'musik-bising.png',
            'Album instrumental yang disusun dari rekaman jalanan, pasar, dan stasiun.');
        $this->content($raka, 'Lintas Arjuna', 'Game', 'game-arjuna.png',
            'Game petualangan mendaki gunung sambil mengatur bekal, cuaca, dan tenaga.');
        $this->content($sinta, 'Kos Nomor 13', 'Serial', 'serial-kos.png',
            'Enam penghuni kos, satu dapur, dan daftar piket yang tidak pernah ditaati.');
        $this->content($raka, 'Ngoding Sampai Subuh', 'Podcast', 'podcast-ngoding.png',
            'Obrolan mahasiswa informatika tentang bug, tugas besar, dan kopi sachet.');
        $this->content($sinta, 'Hujan Pukul Lima', 'Musik', 'musik-hujan.png',
            'Lima lagu akustik untuk menemani perjalanan pulang di sore yang basah.');
        $this->content($raka, 'Malam di Kayutangan', 'Film', 'film-kayutangan.png',
            'Dua sahabat lama bertemu lagi dan menyusuri kota tua sampai pagi.');
    }

    private function account(string $name, string $email, string $role): User
    {
        $user = new User(['name' => $name, 'email' => $email, 'password' => 'password123']);
        $user->role = $role;
        $user->save();

        return $user;
    }

    private function content(User $creator, string $title, string $category, string $cover, string $description): void
    {
        $path = "covers/$cover";
        Storage::disk('public')->put($path, file_get_contents(database_path("seeders/$path")));

        $creator->contents()->create([
            'title' => $title,
            'category' => $category,
            'description' => $description,
            'file_path' => $path,
        ]);
    }
}
