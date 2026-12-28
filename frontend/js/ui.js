// Fungsi bantu tampilan yang dipakai semua halaman.

// Membuat elemen lewat textContent, bukan innerHTML, supaya judul atau
// deskripsi dari pengguna tidak pernah dijalankan sebagai HTML (mencegah XSS).
function createElement(tag, { text, className, ...props } = {}, children = []) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  Object.assign(element, props);
  element.append(...children);
  return element;
}

function showMessage(element, type, text) {
  element.className = `message ${type}`;
  element.textContent = text;
  element.hidden = !text;
}

function setLoading(button, isLoading, loadingText) {
  if (isLoading) {
    button.dataset.label = button.textContent;
    button.textContent = loadingText;
  } else {
    button.textContent = button.dataset.label;
  }
  button.disabled = isLoading;
}

// Menampilkan error 422 dari Laravel: { errors: { title: ['...'] } }
function showFieldErrors(form, errors = {}) {
  Object.entries(errors).forEach(([field, messages]) => {
    const errorEl = form.querySelector(`#error-${field}`);
    if (errorEl) errorEl.textContent = messages[0];
    form.elements[field]?.setAttribute('aria-invalid', 'true');
  });
  form.querySelector('[aria-invalid="true"]')?.focus();
}

function clearFieldErrors(form) {
  form.querySelectorAll('[id^="error-"]').forEach((el) => { el.textContent = ''; });
  form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
}

// Navigasi disusun dari role. Untuk role user, link Creator Studio
// memang tidak pernah dibuat, bukan hanya disembunyikan dengan CSS.
function renderNavigation() {
  const nav = document.querySelector('#nav');
  nav.replaceChildren(createElement('a', { text: 'Beranda', href: 'index.html' }));

  if (canOpenStudio()) {
    nav.append(createElement('a', { text: 'Creator Studio', href: 'studio.html', id: 'creator-studio-menu' }));
  }

  if (isLoggedIn()) {
    const name = localStorage.getItem('userName');
    const role = localStorage.getItem('userRole');
    const logoutBtn = createElement('button', { text: 'Logout', type: 'button', className: 'button small' });
    logoutBtn.addEventListener('click', () => logout(logoutBtn));
    nav.append(createElement('span', { text: `${name} (${role})`, className: 'who' }), logoutBtn);
  } else {
    nav.append(
      createElement('a', { text: 'Login', href: 'login.html' }),
      createElement('a', { text: 'Daftar', href: 'register.html', className: 'button small' }),
    );
  }

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('a').forEach((link) => {
    if (link.getAttribute('href') === currentPage) link.setAttribute('aria-current', 'page');
  });
}
