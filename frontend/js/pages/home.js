const listEl = document.querySelector('#content-list');
const statusEl = document.querySelector('#status-message');
const paginationEl = document.querySelector('#pagination');

async function getContents(page = 1) {
  showMessage(statusEl, 'loading', 'Memuat konten...');
  listEl.replaceChildren(...Array.from({ length: 8 }, () => createElement('li', { className: 'card skeleton' })));
  paginationEl.replaceChildren();

  try {
    const result = await apiFetch(`${ENDPOINTS.contents}?page=${page}`);

    showMessage(statusEl, 'info', result.data.length ? '' : 'Belum ada konten. Konten baru dari creator akan muncul di sini.');
    listEl.replaceChildren(...result.data.map(renderCard));
    renderPagination(result.meta);
  } catch (error) {
    listEl.replaceChildren();
    showMessage(statusEl, 'error', `Gagal memuat konten. ${error.message}`);

    const retryBtn = createElement('button', { text: 'Coba lagi', type: 'button', className: 'button' });
    retryBtn.addEventListener('click', () => getContents(page));
    paginationEl.replaceChildren(retryBtn);
  }
}

// Kartu bisa dibalik: depan gambar cover, belakang deskripsi
function renderCard(content) {
  const flipper = createElement('button', { type: 'button', className: 'flipper', ariaLabel: `Balik kartu ${content.title}`, ariaExpanded: 'false' }, [
    createElement('span', { className: 'front' }, [
      createElement('img', { src: content.file_url || '', alt: `Cover ${content.title}` }),
    ]),
    createElement('span', { className: 'back', text: content.description }),
  ]);

  flipper.addEventListener('click', () => {
    flipper.ariaExpanded = flipper.ariaExpanded === 'true' ? 'false' : 'true';
  });

  return createElement('li', { className: 'card' }, [
    flipper,
    createElement('h2', { text: content.title }),
    createElement('p', { text: `${content.category} oleh ${content.creator}` }),
  ]);
}

function renderPagination(meta) {
  if (meta.last_page <= 1) return;

  const addButton = (text, page, disabled) => {
    const button = createElement('button', { text, type: 'button', className: 'button', disabled });
    button.addEventListener('click', () => getContents(page));
    paginationEl.append(button);
  };

  addButton('Sebelumnya', meta.current_page - 1, meta.current_page === 1);
  paginationEl.append(createElement('span', { text: `Halaman ${meta.current_page} dari ${meta.last_page}` }));
  addButton('Berikutnya', meta.current_page + 1, meta.current_page === meta.last_page);
}

renderNavigation();
getContents();
