for (const opener of document.querySelectorAll('[data-dialog]')) {
  opener.addEventListener('click', () => {
    document.getElementById(opener.dataset.dialog).showModal();
  });
}

const books = Array.from(document.querySelectorAll('.book'));
const filters = document.querySelectorAll('.tools button');
const resultCount = document.querySelector('#result-count');
const search = document.querySelector('#book-search');
const noResults = document.querySelector('#no-results');
let activeEra = 'all';

function normalizeTitle(value) {
  return value.toLowerCase().replace(/[’']/g, '').trim();
}

function updateCatalog() {
  const phrase = normalizeTitle(search.value);
  let visible = 0;
  for (const book of books) {
    const matchesEra = activeEra === 'all' || book.dataset.era === activeEra;
    book.hidden = !(matchesEra && normalizeTitle(titleOf(book)).includes(phrase));
    if (!book.hidden) visible++;
  }
  resultCount.textContent = visible === 1 ? '1 book' : visible + ' books';
  noResults.hidden = visible > 0;
}

for (const filter of filters) {
  filter.addEventListener('click', () => {
    activeEra = filter.dataset.era;
    for (const option of filters) {
      option.setAttribute('aria-pressed', String(option === filter));
    }
    updateCatalog();
  });
}
search.addEventListener('input', updateCatalog);
updateCatalog();

const storageKey = 'night-shelf:reading-list:v1';
const bookById = new Map(books.map(book => [book.id, book]));
const savedList = document.querySelector('#saved-list');
const emptyMessage = document.querySelector('#saved-empty');
const savedCount = document.querySelector('#saved-count');
let saved = new Set();
try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(stored)) saved = new Set(stored.filter(id => bookById.has(id)));
} catch {
  // Some offline browsers disable storage. The list still works in this tab.
}

function titleOf(book) {
  return book.querySelector('h3').textContent;
}

function renderSaved() {
  savedCount.textContent = String(saved.size);
  emptyMessage.hidden = saved.size > 0;
  savedList.replaceChildren();
  for (const book of books) {
    const button = book.querySelector('.save');
    const title = titleOf(book);
    const selected = saved.has(book.id);
    button.textContent = selected ? '✓ Saved' : '+ Save book';
    button.setAttribute('aria-pressed', String(selected));
    button.setAttribute('aria-label', (selected ? 'Remove ' : 'Save ') + title);
  }
  for (const id of saved) {
    const title = titleOf(bookById.get(id));
    const item = document.createElement('li');
    item.append(title);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', 'Remove ' + title + ' from my list');
    remove.addEventListener('click', () => {
      toggleSaved(id);
      (savedList.querySelector('button') || emptyMessage).focus();
    });
    item.append(remove);
    savedList.append(item);
  }
}

function toggleSaved(id) {
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...saved]));
  } catch {
    // Keep the in-memory list when the browser cannot persist changes.
  }
  renderSaved();
}

for (const book of books) {
  book.querySelector('.save').addEventListener('click', () => toggleSaved(book.id));
}
renderSaved();
