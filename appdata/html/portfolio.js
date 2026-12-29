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

fill('marquee', [0, 1], () => [...STACK, ...TOOLS.map(t => t[1])].map(s => `<span>${s}</span>`).join(''));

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
