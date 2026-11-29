document.querySelector('#inquiry').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#nama').value.trim();
  const message = document.querySelector('#pesan').value.trim();
  const url = new URL(event.currentTarget.action);
  url.searchParams.set('text', `Halo PT Solusi Kode Utama, saya ${name}.\n\n${message}`);
  window.location.assign(url.href);
});

// Mobile navigation is a disclosure; without JS the original links stay visible.
const toggle = document.querySelector('.nav-toggle');
const siteNav = document.getElementById('site-nav');
const narrow = matchMedia('(max-width: 767px)');
function setMenu(open) {
  toggle.hidden = !narrow.matches;
  siteNav.hidden = narrow.matches && !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
}
toggle.addEventListener('click', () => setMenu(siteNav.hidden));
siteNav.addEventListener('click', e => { if(e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && narrow.matches && !siteNav.hidden) { setMenu(false); toggle.focus(); }
});
document.addEventListener('click', e => { if(!toggle.contains(e.target) && !siteNav.contains(e.target) && narrow.matches && !siteNav.hidden) setMenu(false); });
narrow.addEventListener('change', () => setMenu(false));
setMenu(false);
