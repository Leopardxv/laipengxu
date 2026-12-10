const list = document.querySelector('#entries');
const entries = [...list.children];
const filters = [...document.querySelectorAll('[data-filter]')];
const order = document.querySelector('#order');
const results = document.querySelector('#results');
let activeFilter = 'all';

function update() {
  const sorted = [...entries].sort((a, b) => {
    const delta = Number(a.dataset.sort) - Number(b.dataset.sort);
    return order.value === 'asc' ? delta : -delta;
  });
  let visible = 0;
  for (const entry of sorted) {
    entry.hidden = activeFilter !== 'all' && entry.dataset.type !== activeFilter;
    if (!entry.hidden) visible += 1;
  }
  list.append(...sorted);
  results.textContent = '显示 ' + visible + ' 个项目';
}

for (const button of filters) {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    for (const item of filters) {
      item.setAttribute('aria-pressed', String(item === button));
    }
    update();
  });
}

order.addEventListener('change', update);
document.querySelector('.controls').hidden = false;
