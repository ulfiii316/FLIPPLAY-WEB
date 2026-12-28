const form = document.querySelector('#register-form');
const messageEl = document.querySelector('#form-message');

async function register(event) {
  event.preventDefault();
  const submitBtn = form.querySelector('button[type="submit"]');

  clearFieldErrors(form);
  showMessage(messageEl, 'error', '');
  setLoading(submitBtn, true, 'Mendaftarkan...');

  try {
    await apiFetch(ENDPOINTS.register, {
      method: 'POST',
      auth: false,
      body: JSON.stringify({
        name: form.elements.name.value,
        email: form.elements.email.value,
        password: form.elements.password.value,
        password_confirmation: form.elements.password_confirmation.value,
      }),
    });

    setFlash('success', 'Registrasi berhasil. Silakan login dengan akun barumu.');
    window.location.replace('login.html');
  } catch (error) {
    if (error.status === 422) {
      showFieldErrors(form, error.body?.errors);
    } else {
      showMessage(messageEl, 'error', error.message);
    }
  } finally {
    setLoading(submitBtn, false);
  }
}

if (isLoggedIn()) window.location.replace('index.html');

renderNavigation();
form.addEventListener('submit', register);
