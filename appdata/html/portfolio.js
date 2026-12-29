const fill = (id, list, fn) => document.getElementById(id).innerHTML = list.map(fn).join('');
const ext = 'target="_blank" rel="noopener noreferrer"';

fill('videos', VIDEOS, v => `
  <article>
    <button data-id="${v.id}" aria-label="Play ${v.title}" style="background-image:url(https://i.ytimg.com/vi/${v.id}/hqdefault.jpg)"><span>Play</span></button>
    <h3>${v.title}</h3>
    <p>${[v.type, v.role].filter(Boolean).join(', ')}</p>
    ${v.desc ? `<p>${v.desc}</p>` : ''}
  </article>`);
fill('stack', STACK, s => `<li>${s}</li>`);
fill('posts', POSTS, p => `<li><a href="${p.href}" ${ext}>${p.title}</a></li>`);
fill('tools', TOOLS, ([icon, name, use]) => `<li><img src="assets/icons/${icon}.png" alt=""><b>${name}</b><span>${use}</span></li>`);
fill('links', LINKS, ([icon, name, info, url, color]) => `<li style="--c:${color}"><a href="${url}" ${url.startsWith('mailto:') ? '' : ext}><i class="${icon}"></i><b>${name}</b><span>${info}</span></a></li>`);

// iframe baru dimuat saat diklik
document.getElementById('videos').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  b.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0" title="${b.getAttribute('aria-label')}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
});

fill('marquee', [0, 1, 2, 3], () => [...STACK, ...STACK, ...STACK].map(s => `<span>${s}</span>`).join(''));

// muncul saat di-scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll('section:not(.hero) h2, .work article, .split > *, .social li').forEach(el => {
  el.classList.add('reveal'); io.observe(el);
});

addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.getElementById('progress').style.transform = `scaleX(${max ? scrollY / max : 0})`;
}, { passive: true });

// scroll halus saat menu atau tombol section diklik
let frame;
const stop = () => cancelAnimationFrame(frame);
['wheel', 'touchstart', 'mousedown', 'keydown'].forEach(n => addEventListener(n, stop, { passive: true }));

document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  const el = a && document.querySelector(a.getAttribute('href'));
  if (!el || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  stop();
  const from = scrollY;
  const nav = document.querySelector('.nav').offsetHeight;
  const max = document.documentElement.scrollHeight - innerHeight;
  const to = a.hash === '#top' ? 0 : Math.min(max, el.getBoundingClientRect().top + from - nav);
  const duration = Math.min(1200, 500 + Math.abs(to - from) * 0.25);
  let start;
  const step = now => {
    start ??= now;
    const t = Math.min(1, (now - start) / duration);
    const ease = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
    scrollTo(0, from + (to - from) * ease);
    if (t < 1) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
  history.pushState(null, '', a.hash);
});
