const STORAGE_KEY = 'gitkhar.catalog.v1';
const STATUSES = ['Хочу вивчити', 'Вчу', 'Вже вмію'];
const starterSong = {
  id: 'yak-nikoly-ocean-elzy',
  title: 'Як ніколи',
  artist: 'Океан Ельзи',
  chords: '',
  strumming: '',
  tutorial: 'https://youtu.be/gQvQEh1BUds',
  performance: '',
  lyrics: '',
  notes: '',
  status: STATUSES[0],
  favorite: false
};

const grid = document.querySelector('#song-grid');
const emptyState = document.querySelector('#empty-state');
const dialog = document.querySelector('#song-dialog');
const form = document.querySelector('#song-form');
const toast = document.querySelector('#toast');
let activeFilter = 'all';
let toastTimer;

function isValidSong(song) {
  return song && typeof song === 'object'
    && typeof song.id === 'string'
    && typeof song.title === 'string' && song.title.trim().length > 0
    && typeof song.artist === 'string' && song.artist.trim().length > 0
    && typeof song.chords === 'string'
    && typeof song.strumming === 'string'
    && typeof song.tutorial === 'string'
    && typeof song.performance === 'string'
    && typeof song.lyrics === 'string'
    && typeof song.notes === 'string'
    && STATUSES.includes(song.status)
    && typeof song.favorite === 'boolean';
}

function readCatalog() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) return [starterSong];
    const songs = JSON.parse(stored);
    if (!Array.isArray(songs) || !songs.every(isValidSong)) {
      throw new Error('Файл каталогу має неправильний формат.');
    }
    return songs;
  } catch (error) {
    console.error('Не вдалося прочитати каталог GitKhar:', error);
    showToast('Не вдалося прочитати каталог із цього браузера. Початкову пісню показано тимчасово.', true);
    return [starterSong];
  }
}

let songs = readCatalog();

function showToast(message, isError = false) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.toggle('is-error', isError);
  toast.classList.add('is-visible');
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3600);
}

function saveCatalog(message = 'Каталог збережено на цьому пристрої.') {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(songs));
    renderSongs();
    showToast(message);
    return true;
  } catch (error) {
    console.error('Не вдалося зберегти каталог GitKhar:', error);
    showToast('Не вдалося зберегти дані. Перевірте вільне місце й налаштування браузера.', true);
    return false;
  }
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function safeExternalUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
  } catch {
    return '';
  }
}

function addLink(container, label, value, symbol) {
  const url = safeExternalUrl(value);
  if (!url) return;
  const link = makeElement('a', 'card-link');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  const icon = makeElement('span', '', symbol);
  link.append(icon, document.createTextNode(label));
  container.append(link);
}

function createSongCard(song) {
  const card = makeElement('article', 'song-card');
  const top = makeElement('div', 'card-top');
  const badge = makeElement('span', 'status-badge', song.status);
  badge.dataset.status = song.status;
  const actions = makeElement('div', 'card-actions');
  const favorite = makeElement('button', `icon-button${song.favorite ? ' is-favorite' : ''}`, song.favorite ? '♥' : '♡');
  favorite.type = 'button';
  favorite.setAttribute('aria-label', song.favorite ? 'Прибрати з улюблених' : 'Додати в улюблені');
  favorite.addEventListener('click', () => {
    song.favorite = !song.favorite;
    saveCatalog(song.favorite ? 'Додано в улюблені.' : 'Прибрано з улюблених.');
  });
  const edit = makeElement('button', 'icon-button', '✎');
  edit.type = 'button';
  edit.setAttribute('aria-label', `Редагувати: ${song.title}`);
  edit.addEventListener('click', () => openEditor(song));
  const remove = makeElement('button', 'icon-button delete-button', '×');
  remove.type = 'button';
  remove.setAttribute('aria-label', `Видалити: ${song.title}`);
  remove.addEventListener('click', () => {
    if (!window.confirm(`Видалити «${song.title}» з каталогу?`)) return;
    songs = songs.filter(item => item.id !== song.id);
    saveCatalog('Пісню видалено.');
  });
  actions.append(favorite, edit, remove);
  top.append(badge, actions);

  const title = makeElement('h3', '', song.title);
  const artist = makeElement('p', 'song-artist', song.artist);
  const chords = makeElement('div', 'chord-preview', song.chords.trim() || 'Акорди ще не додано');
  const links = makeElement('div', 'card-links');
  addLink(links, 'Урок', song.tutorial, '▶');
  addLink(links, 'Моє виконання', song.performance, '↗');
  addLink(links, 'Текст / джерело', song.lyrics, '↗');
  const note = makeElement('p', 'card-note', song.notes);
  note.hidden = !song.notes.trim();

  card.append(top, title, artist, chords);
  if (song.strumming.trim()) card.append(makeElement('p', 'card-note', `Бій: ${song.strumming}`));
  card.append(links, note);
  return card;
}

function renderSongs() {
  const query = document.querySelector('#search-input').value.trim().toLocaleLowerCase('uk');
  const visibleSongs = songs.filter(song => {
    const matchesText = `${song.title} ${song.artist}`.toLocaleLowerCase('uk').includes(query);
    const matchesFilter = activeFilter === 'all'
      || (activeFilter === 'favorites' ? song.favorite : song.status === activeFilter);
    return matchesText && matchesFilter;
  });

  grid.replaceChildren(...visibleSongs.map(createSongCard));
  document.querySelector('#song-count').textContent = String(songs.length);
  emptyState.hidden = visibleSongs.length > 0;

  const noSongs = songs.length === 0;
  document.querySelector('#empty-title').textContent = noSongs ? 'Тут поки тихо' : 'Нічого не знайдено';
  document.querySelector('#empty-description').textContent = noSongs
    ? 'Додай першу пісню й почни збирати свою колекцію.'
    : 'Спробуй інший запит або зміни фільтр.';
  document.querySelector('#empty-add-button').hidden = !noSongs;
}

function openEditor(song) {
  form.reset();
  document.querySelector('#song-id').value = song?.id || '';
  document.querySelector('#song-title').value = song?.title || '';
  document.querySelector('#song-artist').value = song?.artist || '';
  document.querySelector('#song-chords').value = song?.chords || '';
  document.querySelector('#song-strumming').value = song?.strumming || '';
  document.querySelector('#song-tutorial').value = song?.tutorial || '';
  document.querySelector('#song-performance').value = song?.performance || '';
  document.querySelector('#song-lyrics').value = song?.lyrics || '';
  document.querySelector('#song-notes').value = song?.notes || '';
  document.querySelector('#song-status').value = song?.status || STATUSES[0];
  document.querySelector('#song-favorite').checked = song?.favorite || false;
  document.querySelector('#dialog-title').textContent = song ? 'Редагувати пісню' : 'Нова пісня';
  dialog.showModal();
  document.querySelector('#song-title').focus();
}

document.querySelector('#add-song-button').addEventListener('click', () => openEditor());
document.querySelector('#empty-add-button').addEventListener('click', () => openEditor());
document.querySelector('#cancel-button').addEventListener('click', () => dialog.close());
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
document.querySelector('#search-input').addEventListener('input', renderSongs);

document.querySelector('.filter-group').addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll('.filter-button').forEach(filter => {
    filter.classList.toggle('is-active', filter === button);
  });
  renderSongs();
});

document.addEventListener('keydown', event => {
  if (event.key === '/' && !dialog.open && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    document.querySelector('#search-input').focus();
  }
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const id = document.querySelector('#song-id').value;
  const existingIndex = songs.findIndex(song => song.id === id);
  const song = {
    id: id || (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`),
    title: document.querySelector('#song-title').value.trim(),
    artist: document.querySelector('#song-artist').value.trim(),
    chords: document.querySelector('#song-chords').value.trim(),
    strumming: document.querySelector('#song-strumming').value.trim(),
    tutorial: document.querySelector('#song-tutorial').value.trim(),
    performance: document.querySelector('#song-performance').value.trim(),
    lyrics: document.querySelector('#song-lyrics').value.trim(),
    notes: document.querySelector('#song-notes').value.trim(),
    status: document.querySelector('#song-status').value,
    favorite: document.querySelector('#song-favorite').checked
  };
  if (existingIndex < 0) songs.unshift(song);
  else songs[existingIndex] = song;
  if (saveCatalog(existingIndex < 0 ? 'Пісню додано до каталогу.' : 'Зміни збережено.')) dialog.close();
});

document.querySelector('#export-button').addEventListener('click', () => {
  const data = new Blob([JSON.stringify(songs, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(data);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'gitkhar-catalog.json';
  link.click();
  URL.revokeObjectURL(url);
  showToast('Каталог експортовано у JSON-файл.');
});

document.querySelector('#import-button').addEventListener('click', () => document.querySelector('#import-input').click());
document.querySelector('#import-input').addEventListener('change', async event => {
  const [file] = event.target.files;
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (!Array.isArray(imported) || !imported.every(isValidSong)) {
      throw new Error('Очікується JSON-масив пісень GitKhar із заповненими обов’язковими полями.');
    }
    songs = imported;
    if (saveCatalog('Каталог імпортовано.')) event.target.value = '';
  } catch (error) {
    console.error('Не вдалося імпортувати каталог GitKhar:', error);
    showToast(error instanceof SyntaxError ? 'Файл не є коректним JSON.' : error.message, true);
    event.target.value = '';
  }
});

renderSongs();
