const tiles = document.querySelectorAll('.play-tile');
const title = document.getElementById('detail-title');
const desc = document.getElementById('detail-desc');
tiles.forEach(tile => tile.addEventListener('click', () => {
  tiles.forEach(t => t.classList.remove('active'));
  tile.classList.add('active');
  title.textContent = tile.dataset.title;
  desc.textContent = tile.dataset.desc;
}));
document.getElementById('year').textContent = new Date().getFullYear();
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
