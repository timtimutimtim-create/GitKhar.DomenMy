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

const starterCatalog = [starterSong, ...[
  {
    "id": "collection-20261216-1",
    "artist": "Макс Корж",
    "title": "Где я?",
    "lyrics": "https://mychords.net/ru/maks_korj/60969-maks-korzh-gde-ya.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-2",
    "artist": "Макс Корж",
    "title": "Жить в кайф",
    "lyrics": "https://mychords.net/ru/maks_korj/64692-maks-korzh-zhit-v-kajf.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-3",
    "artist": "Макс Корж",
    "title": "Зелёный чемодан",
    "lyrics": "https://mychords.net/ru/maks_korj/65383-maks-korzh-zelenyj-chemodan.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-4",
    "artist": "Макс Корж",
    "title": "Мой друг",
    "lyrics": "https://mychords.net/ru/maks_korj/87627-maks-korzh-maks-korzh-moj-drug.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-5",
    "artist": "Макс Корж",
    "title": "Мотылёк",
    "lyrics": "https://mychords.net/ru/maks_korj/62753-maks-korzh-motylek.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-6",
    "artist": "Макс Корж",
    "title": "Моя девочка не верит мне",
    "lyrics": "https://mychords.net/uk/maks_korj/224616-maks-korzh-moya-devochka-ne-verit-mne.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-7",
    "artist": "Макс Корж",
    "title": "Настоящий",
    "lyrics": "https://mychords.net/ru/maks_korj/87733-maks-korzh-nastoyashhij.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-8",
    "artist": "Макс Корж",
    "title": "Нет никаких правил!",
    "lyrics": "https://mychords.net/ru/maks_korj/65394-maks-korzh-net-nikakix-pravil.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-9",
    "artist": "Макс Корж",
    "title": "Пламенный свет",
    "lyrics": "https://mychords.net/ru/maks_korj/70063-maks-korzh-plamennyj-svet.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-10",
    "artist": "Макс Корж",
    "title": "Пьяный дождь",
    "lyrics": "https://mychords.net/ru/maks_korj/97509-maks-korzh-pyanyj-dozhd.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-11",
    "artist": "Макс Корж",
    "title": "Слово пацана",
    "lyrics": "https://mychords.net/ru/maks_korj/78626-maks-korzh-slovo-pacana.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-12",
    "artist": "Макс Корж",
    "title": "Стань же моей рукой",
    "lyrics": "https://mychords.net/ru/maks_korj/63743-maks-korzh-stan-zhe-moej-rukoj.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-13",
    "artist": "Макс Корж",
    "title": "Летай со мной в темноте",
    "lyrics": "https://mychords.net/ru/maks_korj/61356-maks-korzh-letaj-so-mnoj-v-temnote.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-14",
    "artist": "Rotary",
    "title": "Na jednej z dzikich plaż",
    "lyrics": "https://spiewnik.wywrota.pl/rotary/na-jednej-z-dzikich-plaz",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-15",
    "artist": "Gladiator",
    "title": "Hlavu maj hore",
    "lyrics": "https://keksvistextpisneaakordyna.yousongs.cz/pisen/14520-Gladiator-Hlavu-maj-hore.aspx",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-16",
    "artist": "FM",
    "title": "Сепаратюга",
    "lyrics": "https://chordify.net/fr/chords/fm-foundation-mario",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-17",
    "artist": "MORGENSHTERN",
    "title": "Цветок",
    "lyrics": "https://mychords.net/uk/morgenshtern/223355-morgenshtern-tsvetok.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-18",
    "artist": "Voloshyn",
    "title": "Ріка",
    "lyrics": "https://mychords.net/uk/voloshyn/255279-voloshyn-rika.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-19",
    "artist": "Жадан і Собаки",
    "title": "Ріка",
    "lyrics": "https://mychords.net/uk/adan-i-sobaki/185123-adan-i-sobaki-rika.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-20",
    "artist": "Скрябін",
    "title": "Говорили і курили",
    "lyrics": "https://mychords.net/uk/skriabin/69528-skryabin-govorili-i-kurili.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-21",
    "artist": "Скрябін",
    "title": "Добряк",
    "lyrics": "https://mychords.net/uk/skriabin/73648-skryabin-dobryak.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-22",
    "artist": "Скрябін",
    "title": "Місця щасливих людей",
    "lyrics": "https://mychords.net/uk/skriabin/63236-skryabin-a-pamyatayesh-miscya-shhaslivix-lyudej.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-23",
    "artist": "Zoloto",
    "title": "Непроизошло (А подо мной земля крутится)",
    "lyrics": "https://mychords.net/ru/zoloto/193467-zoloto-neproizoshlo-original.html",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-24",
    "artist": "Ліна Костенко",
    "title": "Збірка пісень",
    "lyrics": "https://pisni.club/persons/lina-kostenko/",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-25",
    "artist": "KALUSH",
    "title": "Усі пісні з акордами",
    "lyrics": "https://mychords.net/uk/kalush/",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-26",
    "artist": "Виконавець уточнюється",
    "title": "Я мечту свою искал",
    "lyrics": "",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-27",
    "artist": "Виконавець уточнюється",
    "title": "8 колір",
    "lyrics": "",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-28",
    "artist": "Виконавець уточнюється",
    "title": "Танцы",
    "lyrics": "",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-29",
    "artist": "5’nizza",
    "title": "Я солдат",
    "lyrics": "",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-30",
    "artist": "Чайф",
    "title": "Никто не услышит (Ой-йо)",
    "lyrics": "",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-31",
    "artist": "Би-2",
    "title": "Компромисс",
    "lyrics": "",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-32",
    "artist": "Виконавець уточнюється",
    "title": "Луч солнца золотого",
    "lyrics": "",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-33",
    "artist": "Виконавець уточнюється",
    "title": "Мелодія доща",
    "lyrics": "",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-34",
    "artist": "Виконавець уточнюється",
    "title": "Дешёвые драмы",
    "lyrics": "",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-35",
    "artist": "Скрябін",
    "title": "Спи собі сама",
    "lyrics": "",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-36",
    "artist": "Виконавець уточнюється",
    "title": "Бутилку кефіра",
    "lyrics": "",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-37",
    "artist": "Bob Dylan",
    "title": "Knockin’ on Heaven’s Door",
    "lyrics": "",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  },
  {
    "id": "collection-20261216-38",
    "artist": "Green Day",
    "title": "Basket Case",
    "lyrics": "",
    "chords": "",
    "strumming": "",
    "tutorial": "",
    "performance": "",
    "notes": "",
    "status": "Хочу вивчити",
    "favorite": false
  }
]];
const MIGRATION_KEY = 'gitkhar.catalog.seed.20261216';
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
    if (stored === null) {
const initial = starterCatalog.map(song => ({...song}));
localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
localStorage.setItem(MIGRATION_KEY, '1');
return initial;
}
    const songs = JSON.parse(stored);
    if (!Array.isArray(songs) || !songs.every(isValidSong)) {
      throw new Error('Файл каталогу має неправильний формат.');
    }
    if (!localStorage.getItem(MIGRATION_KEY)) {
const key = song => (song.artist + '|' + song.title).trim().toLocaleLowerCase('uk');
const existing = new Set(songs.map(key));
const ids = new Set(songs.map(song => song.id));
for (const seed of starterCatalog) {
if (!ids.has(seed.id) && !existing.has(key(seed))) songs.push({...seed});
}
localStorage.setItem(STORAGE_KEY, JSON.stringify(songs));
localStorage.setItem(MIGRATION_KEY, '1');
}
return songs;
} catch (error) {
    console.error('Не вдалося прочитати каталог GitKhar:', error);
    showToast('Не вдалося прочитати каталог із цього браузера. Початковий каталог показано тимчасово.', true);
    return starterCatalog.map(song => ({...song}));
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
  addLink(links, 'Акорди / джерело', song.lyrics, '↗');
if (!song.lyrics && !song.chords.trim()) addLink(links, 'Знайти акорди', 'https://www.google.com/search?q=' + encodeURIComponent((song.artist === 'Виконавець уточнюється' ? '' : song.artist + ' ') + song.title + ' акорди chords'), '⌕');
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
