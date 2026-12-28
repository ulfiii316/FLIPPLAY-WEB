// Satu-satunya tempat yang memanggil fetch().
// Tambahkan { auth: false } untuk login dan register: token tidak dilampirkan,
// dan 401 berarti "email/password salah", bukan "sesi berakhir".
async function apiFetch(endpoint, { auth = true, ...options } = {}) {
  const headers = { Accept: 'application/json', ...options.headers };
  const token = localStorage.getItem('token');

  // FormData tidak diberi Content-Type: browser mengisinya sendiri beserta boundary
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (auth && token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, { ...options, headers });
  } catch {
    throw new Error('Tidak bisa terhubung ke server. Pastikan backend berjalan dan CORS sudah benar.');
  }

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const error = new Error(body?.message || `Terjadi kesalahan pada server (${response.status}).`);
    error.status = response.status;
    error.body = body;

    if (response.status === 401 && auth) handleExpiredSession();
    throw error;
  }

  return response.status === 204 ? null : response.json();
}
