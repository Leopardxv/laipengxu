const list = document.querySelector('#entries');
const entries = [...list.children];
const filters = [...document.querySelectorAll('[data-filter]')];
const order = document.querySelector('#order');
const search = document.querySelector('#search');
const results = document.querySelector('#results');
const empty = document.querySelector('#empty');
const viewer = document.querySelector('#image-viewer');
const viewerImage = viewer.querySelector('img');
const viewerCaption = viewer.querySelector('figcaption');
let activeFilter = 'all';

const normalize = text => text.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();
const entryText = new Map(entries.map(entry => [entry, normalize(entry.textContent)]));

function updateResults() {
  const terms = normalize(search.value).split(' ').filter(Boolean);
  let visible = 0;
  for (const entry of entries) {
    const matchesType = activeFilter === 'all' || entry.dataset.type === activeFilter;
    const matchesSearch = terms.every(term => entryText.get(entry).includes(term));
    entry.hidden = !matchesType || !matchesSearch;
    if (!entry.hidden) visible += 1;
  }
  results.textContent = visible === entries.length
    ? entries.length + ' 个项目'
    : '显示 ' + visible + ' / ' + entries.length + ' 个项目';
  empty.hidden = visible > 0;
}

function setFilter(filter) {
  activeFilter = filter;
  for (const button of filters) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  updateResults();
}

for (const button of filters) {
  button.addEventListener('click', () => setFilter(button.dataset.filter));
}

search.addEventListener('input', updateResults);
order.addEventListener('change', () => {
  const direction = order.value === 'asc' ? 1 : -1;
  const sorted = [...entries].sort((a, b) => direction * (a.dataset.sort - b.dataset.sort));
  list.append(...sorted);
});

document.querySelector('#reset').addEventListener('click', () => {
  search.value = '';
  setFilter('all');
  search.focus();
});

function openLinkedProject() {
  const entry = entries.find(item => '#' + item.id === location.hash);
  if (!entry) return;

  if (entry.hidden) {
    search.value = '';
    setFilter('all');
  }
  entry.querySelector('details').open = true;
  entry.scrollIntoView({ block: 'start' });
}

window.addEventListener('hashchange', openLinkedProject);
document.querySelector('.hero-visual a').addEventListener('click', () => {
  if (location.hash === '#eeg-aiot') openLinkedProject();
});

if (typeof viewer.showModal === 'function') {
  for (const image of document.querySelectorAll('.detail-image img')) {
    const caption = image.closest('figure').querySelector('figcaption');
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'enlarge';
    trigger.setAttribute('aria-label', '放大查看' + caption.textContent);
    image.replaceWith(trigger);
    trigger.append(image);
    trigger.addEventListener('click', () => {
      viewerImage.src = image.src;
      viewerImage.alt = image.alt;
      viewerCaption.textContent = caption.textContent;
      viewer.showModal();
    });
  }

  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}

document.querySelector('.controls').hidden = false;
openLinkedProject();
