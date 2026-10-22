const essay = document.querySelector('#essay');
document.querySelector('#read-feature').addEventListener('click', () => essay.showModal());

const books = Array.from(document.querySelectorAll('.book'));
const filters = document.querySelectorAll('.tools button');
const resultCount = document.querySelector('#result-count');
for (const filter of filters) {
  filter.addEventListener('click', () => {
    for (const option of filters) {
      option.setAttribute('aria-pressed', String(option === filter));
    }
    const era = filter.dataset.era;
    for (const book of books) {
      book.hidden = era !== 'all' && book.dataset.era !== era;
    }
    const visible = books.filter(book => !book.hidden).length;
    resultCount.textContent = visible === 1 ? '1 book' : visible + ' books';
  });
}
