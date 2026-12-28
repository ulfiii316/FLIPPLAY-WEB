const form = document.querySelector('#content-form');
const formTitleEl = document.querySelector('#form-title');
const submitBtn = form.querySelector('button[type="submit"]');
const cancelBtn = document.querySelector('#cancel-edit');
const fileHintEl = document.querySelector('#file-hint');
const messageEl = document.querySelector('#page-message');
const listEl = document.querySelector('#my-contents');
const listStatusEl = document.querySelector('#list-status');

let editingId = null; // null = mode tambah, selain itu = id konten yang diubah

function notify(type, text) {
  showMessage(messageEl, type, text);
  messageEl.scrollIntoView({ block: 'nearest' });
}

async function getMyContents() {
  showMessage(listStatusEl, 'loading', 'Memuat kontenmu...');

  try {
    const result = await apiFetch(ENDPOINTS.creatorContents);
    showMessage(listStatusEl, 'info', result.data.length ? '' : 'Belum ada konten. Tambahkan yang pertama lewat form.');
    listEl.replaceChildren(...result.data.map(renderRow));
  } catch (error) {
    listEl.replaceChildren();
    showMessage(listStatusEl, 'error', error.status === 403 ? error.message : `Gagal memuat kontenmu. ${error.message}`);
  }
}

function renderRow(content) {
  const editBtn = createElement('button', { text: 'Ubah', type: 'button', className: 'button small' });
  const deleteBtn = createElement('button', { text: 'Hapus', type: 'button', className: 'button small danger' });
  editBtn.addEventListener('click', () => startEdit(content));
  deleteBtn.addEventListener('click', () => deleteContent(content, deleteBtn));

  return createElement('li', {}, [
    createElement('img', { src: content.file_url || '', alt: `Cover ${content.title}` }),
    createElement('div', {}, [
      createElement('h3', { text: content.title }),
      createElement('p', { text: content.category }),
      createElement('a', { text: 'Buka file gambar', href: content.file_url || '#', target: '_blank', rel: 'noopener' }),
    ]),
    createElement('div', { className: 'actions' }, [editBtn, deleteBtn]),
  ]);
}

// Dipakai untuk tambah dan ubah. Keduanya mengirim FormData.
async function submitContent(event) {
  event.preventDefault();

  const isEdit = editingId !== null;
  const formData = new FormData(form);
  let endpoint = ENDPOINTS.creatorContents;

  if (isEdit) {
    // PHP tidak membaca multipart/form-data pada PATCH, jadi dikirim sebagai
    // POST dengan _method (method spoofing Laravel)
    formData.append('_method', 'PATCH');
    endpoint += `/${editingId}`;

    // Tidak memilih gambar baru = gambar lama dipertahankan
    if (!form.elements.file_path.files.length) formData.delete('file_path');
  }

  clearFieldErrors(form);
  showMessage(messageEl, 'info', '');
  setLoading(submitBtn, true, 'Mengunggah...');
  cancelBtn.disabled = true;

  let saved = false;
  try {
    const result = await apiFetch(endpoint, { method: 'POST', body: formData });
    notify('success', result.message);
    saved = true;
  } catch (error) {
    handleActionError(error, 'Gagal menyimpan konten.');
  } finally {
    setLoading(submitBtn, false);
    cancelBtn.disabled = false;
  }

  if (saved) {
    resetForm();
    getMyContents();
  }
}

async function deleteContent(content, button) {
  if (!confirm(`Hapus "${content.title}"? Tindakan ini tidak bisa dibatalkan.`)) return;

  showMessage(messageEl, 'info', '');
  setLoading(button, true, 'Menghapus...');

  try {
    const result = await apiFetch(`${ENDPOINTS.creatorContents}/${content.id}`, { method: 'DELETE' });
    notify('success', result.message);
    if (editingId === content.id) resetForm();
    getMyContents();
  } catch (error) {
    setLoading(button, false);
    handleActionError(error, 'Gagal menghapus konten.');
    if (error.status === 404) getMyContents();
  }
}

function handleActionError(error, fallback) {
  if (error.status === 422) {
    showFieldErrors(form, error.body?.errors);
    showMessage(messageEl, 'error', 'Data belum valid. Periksa isian yang ditandai.');
  } else if (error.status === 403) {
    notify('error', error.message);
  } else if (error.status === 413) { // file melebihi batas PHP, ditolak sebelum validasi
    showFieldErrors(form, { file_path: [error.message] });
  } else if (error.status !== 401) { // 401 sudah ditangani apiFetch
    notify('error', `${fallback} ${error.message}`);
  }
}

function startEdit(content) {
  resetForm();
  showMessage(messageEl, 'info', '');
  editingId = content.id;

  form.elements.title.value = content.title;
  form.elements.category.value = content.category;
  form.elements.description.value = content.description;

  formTitleEl.textContent = 'Ubah konten';
  submitBtn.textContent = 'Simpan perubahan';
  fileHintEl.textContent = 'Kosongkan jika tidak ingin mengganti gambar.';
  cancelBtn.hidden = false;
  form.elements.title.focus();
}

function resetForm() {
  editingId = null;
  form.reset();
  clearFieldErrors(form);

  formTitleEl.textContent = 'Tambah konten';
  submitBtn.textContent = 'Tambah konten';
  fileHintEl.textContent = 'JPG, PNG, atau WebP, maksimal 2 MB.';
  cancelBtn.hidden = true;
}

// Halaman baru ditampilkan setelah lolos route guard
if (requireStudioAccess()) {
  document.body.hidden = false;
  renderNavigation();
  form.addEventListener('submit', submitContent);
  cancelBtn.addEventListener('click', resetForm);
  getMyContents();
}
