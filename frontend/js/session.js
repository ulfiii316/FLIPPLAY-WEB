// Semua hal tentang sesi login: simpan, baca, hapus, dan jaga halaman.

function saveSession(result) {
  localStorage.setItem('token', result.token);
  localStorage.setItem('userRole', result.user.role);
  localStorage.setItem('userName', result.user.name);
}

function clearSession() {
  localStorage.removeItem('token');
  localStorage.removeItem('userRole');
  localStorage.removeItem('userName');
}

function isLoggedIn() {
  return Boolean(localStorage.getItem('token'));
}

function canOpenStudio() {
  return isLoggedIn() && STUDIO_ROLES.includes(localStorage.getItem('userRole'));
}

// Pesan sekali tampil yang dibawa ke halaman berikutnya
function setFlash(type, text) {
  sessionStorage.setItem('flash', JSON.stringify({ type, text }));
}

function takeFlash() {
  const flash = sessionStorage.getItem('flash');
  sessionStorage.removeItem('flash');
  return flash ? JSON.parse(flash) : null;
}

// Dipanggil apiFetch setiap kali backend membalas 401
function handleExpiredSession() {
  clearSession();
  setFlash('error', 'Sesi kamu telah berakhir, silakan login kembali.');
  window.location.replace('login.html');
}

// Route guard Creator Studio. Mengembalikan false jika pengguna dialihkan.
function requireStudioAccess() {
  if (canOpenStudio()) return true;

  setFlash('error', isLoggedIn()
    ? 'Creator Studio hanya untuk akun creator. Login dengan akun creator untuk membukanya.'
    : 'Silakan login dulu untuk membuka Creator Studio.');
  window.location.replace('login.html');
  return false;
}

async function logout(button) {
  setLoading(button, true, 'Keluar...');

  try {
    await apiFetch(ENDPOINTS.logout, { method: 'POST' });
    setFlash('success', 'Kamu sudah logout.');
  } catch (error) {
    // Token yang sudah tidak valid (401) sudah ditangani apiFetch
    if (error.status !== 401) {
      setFlash('error', `Kamu keluar di perangkat ini, tetapi server tidak merespons: ${error.message}`);
    }
  } finally {
    // Token tetap dihapus walaupun request logout gagal
    clearSession();
    window.location.replace('login.html');
  }
}
