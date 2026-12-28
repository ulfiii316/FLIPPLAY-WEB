const form = document.querySelector('#login-form');
const messageEl = document.querySelector('#form-message');

async function login(event) {
  event.preventDefault();
  const submitBtn = form.querySelector('button[type="submit"]');

  clearFieldErrors(form);
  showMessage(messageEl, 'error', '');
  setLoading(submitBtn, true, 'Memproses...');

  try {
    const result = await apiFetch(ENDPOINTS.login, {
      method: 'POST',
      auth: false,
      body: JSON.stringify({ email: form.elements.email.value, password: form.elements.password.value }),
    });

    saveSession(result);
    window.location.replace('index.html');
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

const flash = takeFlash();
if (flash) {
  showMessage(messageEl, flash.type, flash.text);
} else if (isLoggedIn()) {
  window.location.replace('index.html');
}

renderNavigation();
form.addEventListener('submit', login);
