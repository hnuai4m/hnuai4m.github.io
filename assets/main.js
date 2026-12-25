const root = document.documentElement;
const menu = document.querySelector('.menu');
const links = [...document.querySelectorAll('.side nav a')];

function setMenu(open) {
  root.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? '닫기' : '메뉴';
}
menu.addEventListener('click', () => setMenu(!root.classList.contains('open')));
document.querySelector('main').addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
links.forEach(a => a.addEventListener('click', () => setMenu(false)));

// 현재 보고 있는 항목을 메뉴에 표시
const spots = links.map(a => document.querySelector(a.hash));
function mark() {
  let i = spots.findLastIndex(s => s.getBoundingClientRect().top <= innerHeight * 0.35);
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) i = spots.length - 1;
  links.forEach((a, k) => a.classList.toggle('on', k === Math.max(i, 0)));
}
addEventListener('scroll', mark, { passive: true });
mark();

// 갤러리 사진과 연구 그림 크게 보기
const box = document.querySelector('dialog');
document.querySelectorAll('.shots figure, .zoom').forEach(f => {
  f.querySelector('button').addEventListener('click', () => {
    const img = f.querySelector('img');
    box.querySelector('img').src = img.src;
    box.querySelector('img').alt = img.alt;
    box.querySelector('p').textContent = f.querySelector('figcaption').textContent;
    box.showModal();
  });
});
box.addEventListener('click', e => { if (e.target.tagName !== 'IMG') box.close(); });
