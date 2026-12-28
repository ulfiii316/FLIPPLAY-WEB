// Konfigurasi terpusat. Saat backend pindah alamat, cukup ubah file ini.
const API_BASE_URL = 'http://127.0.0.1:8000/api';

const ENDPOINTS = {
  register: '/auth/register',
  login: '/auth/login',
  logout: '/auth/logout',
  contents: '/contents',
  creatorContents: '/creator/contents',
};

// Role yang boleh membuka Creator Studio
const STUDIO_ROLES = ['creator'];
